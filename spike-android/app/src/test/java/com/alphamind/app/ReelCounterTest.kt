package com.alphamind.app

import org.junit.Assert.assertEquals
import org.junit.Test

class ReelCounterTest {

    private val pkg = "com.google.android.youtube"
    private val byIndex = AppRule(pkg, "YouTube Shorts", listOf("x"), CountStrategy.PAGE_INDEX)
    private val byDebounce = AppRule(pkg, "YouTube Shorts", listOf("x"), CountStrategy.SCROLL_DEBOUNCE, quietGapMs = 600)

    private fun counter(rule: AppRule) = ReelCounter(mapOf(rule.packageName to rule))

    private fun scroll(index: Int, t: Long, onReels: Boolean = true) =
        ScreenEvent(pkg, EventKind.SCROLL, onReels, index, t)

    private fun other(kind: EventKind, t: Long, onReels: Boolean) = ScreenEvent(pkg, kind, onReels, -1, t)

    private fun ReelCounter.total(vararg events: ScreenEvent) = events.sumOf { onEvent(it) }

    @Test
    fun firstIndexIsBaselineNotAReel() {
        assertEquals(0, counter(byIndex).total(scroll(4, 0)))
    }

    @Test
    fun eachNewHigherIndexCountsOnce() {
        val c = counter(byIndex)
        assertEquals(3, c.total(scroll(0, 0), scroll(1, 1000), scroll(2, 2000), scroll(3, 3000)))
    }

    @Test
    fun repeatedEventsForTheSameIndexDoNotCount() {
        val c = counter(byIndex)
        assertEquals(1, c.total(scroll(0, 0), scroll(1, 100), scroll(1, 120), scroll(1, 140)))
    }

    @Test
    fun scrollingBackDoesNotCountAndRewatchingDoesNotDoubleCount() {
        val c = counter(byIndex)
        // 0 -> 1 -> 2 counts 2. Back to 1 counts 0. Forward to 2 again counts 0. On to 3 counts 1.
        assertEquals(3, c.total(scroll(0, 0), scroll(1, 1), scroll(2, 2), scroll(1, 3), scroll(2, 4), scroll(3, 5)))
    }

    @Test
    fun fastFlingCountsSkippedPagesButCapsTheJump() {
        val c = counter(byIndex)
        assertEquals(2, c.total(scroll(0, 0), scroll(2, 100)))
        assertEquals(3, c.total(scroll(50, 200))) // bigger than MAX_JUMP: capped
    }

    @Test
    fun leavingReelsStartsANewSession() {
        val c = counter(byIndex)
        c.total(scroll(0, 0), scroll(1, 1), scroll(2, 2))
        c.onEvent(other(EventKind.WINDOW, 10, onReels = false))
        // Back in reels at index 0: that is a fresh baseline, not a regression and not a new reel.
        assertEquals(0, c.total(scroll(0, 20)))
        assertEquals(1, c.total(scroll(1, 30)))
    }

    @Test
    fun feedScrollingDoesNotCountOrEndTheSession() {
        val c = counter(byIndex)
        c.total(scroll(0, 0), scroll(1, 1))
        assertEquals(0, c.total(scroll(9, 5, onReels = false)))
        assertEquals(0, c.total(scroll(1, 6))) // session survived: index 1 is not new
        assertEquals(1, c.total(scroll(2, 7)))
    }

    @Test
    fun nonScrollEventsOnReelsNeverCount() {
        val c = counter(byIndex)
        assertEquals(0, c.total(other(EventKind.CONTENT, 0, true), other(EventKind.WINDOW, 1, true)))
    }

    @Test
    fun otherPackagesAreIgnored() {
        val c = counter(byIndex)
        assertEquals(0, c.onEvent(ScreenEvent("com.example.other", EventKind.SCROLL, true, 3, 0)))
    }

    @Test
    fun fallbackRuleCountsAppsWithoutTheirOwnRule() {
        val c = ReelCounter(emptyMap(), DefaultRules.generic)
        val other = "com.example.shorts"
        val total = listOf(0, 1, 2, 3).sumOf { c.onEvent(ScreenEvent(other, EventKind.SCROLL, true, it, it * 1000L)) }
        assertEquals(3, total)
    }

    @Test
    fun pagerHeuristicAcceptsAFullScreenVideoPager() {
        // 1080x2400 screen, pager fills it, two screen-sized pages attached (current and next).
        assertEquals(true, PagerHeuristic.looksLikeFullScreenPager(1080, 2300, 1080, 2400, listOf(2300, 2300)))
    }

    @Test
    fun pagerHeuristicRejectsAnOrdinaryFeed() {
        // Many small posts on screen at once.
        assertEquals(false, PagerHeuristic.looksLikeFullScreenPager(1080, 2000, 1080, 2400, listOf(700, 800, 650, 500, 400)))
        // A few tall posts, but none close to the container height.
        assertEquals(false, PagerHeuristic.looksLikeFullScreenPager(1080, 2000, 1080, 2400, listOf(900, 900)))
    }

    @Test
    fun pagerHeuristicRejectsSmallOrNarrowContainers() {
        assertEquals(false, PagerHeuristic.looksLikeFullScreenPager(1080, 900, 1080, 2400, listOf(900)))
        assertEquals(false, PagerHeuristic.looksLikeFullScreenPager(500, 2300, 1080, 2400, listOf(2300)))
        assertEquals(false, PagerHeuristic.looksLikeFullScreenPager(1080, 2300, 1080, 2400, emptyList()))
    }

    @Test
    fun debounceCountsOncePerSwipeBurst() {
        val c = counter(byDebounce)
        // One swipe is a burst of events within 600 ms; the next swipe starts after a quiet gap.
        val burst1 = c.total(scroll(-1, 0), scroll(-1, 50), scroll(-1, 100), scroll(-1, 300))
        val burst2 = c.total(scroll(-1, 1500), scroll(-1, 1550))
        assertEquals(1, burst1)
        assertEquals(1, burst2)
    }

    @Test
    fun debounceTreatsAContinuousScrollAsOneSwipe() {
        val c = counter(byDebounce)
        val events = (0..20).map { scroll(-1, it * 200L) } // never quiet for 600 ms
        assertEquals(1, c.total(*events.toTypedArray()))
    }
}
