package com.alphamind.app

import android.accessibilityservice.AccessibilityService
import android.graphics.Rect
import android.os.SystemClock
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo

/**
 * Counts reels/shorts in any app. Two signals say "the user is on a reels screen":
 *  1. a known app's reels view ID is on screen (see [DefaultRules]), or
 *  2. a full-screen vertical pager is scrolling (see [PagerHeuristic]), which works in apps we have no rule for.
 * It reads view IDs, window sizes and scroll positions only. It never reads or stores text, images or anything
 * the user sees.
 */
class ReelAccessibilityService : AccessibilityService() {

    private val rules = DefaultRules.byPackage
    private val counter = ReelCounter(rules, fallback = DefaultRules.generic)
    private lateinit var store: CountStore
    private lateinit var overlay: CounterOverlay
    private lateinit var brake: BrakeOverlay

    private val handler = android.os.Handler(android.os.Looper.getMainLooper())
    private var widgetRefreshPending = false

    private val onReelsByIdCache = HashMap<String, Boolean>()
    private val lastIdCheckMs = HashMap<String, Long>()
    private val pagerVerdict = HashMap<String, Boolean>()
    private val lastPagerCheckMs = HashMap<String, Long>()
    private val pagerUntilMs = HashMap<String, Long>()
    private val seenIds = HashMap<String, MutableSet<String>>()
    private val lastDumpMs = HashMap<String, Long>()

    override fun onServiceConnected() {
        store = CountStore(this)
        overlay = CounterOverlay(this, store)
        brake = BrakeOverlay(this)
        instance = this
        if (store.debug) store.log("service connected")
    }

    override fun onUnbind(intent: android.content.Intent?): Boolean {
        if (::overlay.isInitialized) overlay.hide()
        if (::brake.isInitialized) brake.hide()
        instance = null
        return super.onUnbind(intent)
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent) {
        val pkg = event.packageName?.toString() ?: return
        if (pkg == packageName || pkg in IGNORED_PACKAGES) return
        val kind = when (event.eventType) {
            AccessibilityEvent.TYPE_VIEW_SCROLLED -> EventKind.SCROLL
            AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED -> EventKind.CONTENT
            AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED -> EventKind.WINDOW
            else -> return
        }
        val now = SystemClock.uptimeMillis()
        val rule = rules[pkg]
        if (brake.isShowing && kind == EventKind.WINDOW && brake.shownFor != null && pkg != brake.shownFor) brake.hide()

        if (kind == EventKind.WINDOW && rule == null) overlay.hide() // moved to an app we have no rule for
        if (rule != null && kind != EventKind.CONTENT) overlay.show(store.total()) // a watched app opened or scrolled

        val onReelsById = rule != null && isOnReelsById(pkg, rule, now, force = kind == EventKind.WINDOW)
        val onReels = onReelsById || isOnReelsByPager(pkg, event, kind, now)
        if (store.debug && rule != null) dumpNewIds(pkg, now)

        // Scroll events report the first visible item. Mid-swipe it is still the old page, so it only
        // changes once the new page has taken over, which is when we want to count.
        val added = counter.onEvent(ScreenEvent(pkg, kind, onReels, event.fromIndex, now))
        if (added > 0) {
            store.add(pkg, added)
            overlay.show(store.total())
            scheduleWidgetRefresh()
            maybeBrake(pkg)
        }

        if (store.debug && (kind == EventKind.SCROLL || added > 0) && (onReels || added > 0)) {
            store.log("$kind $pkg from=${event.fromIndex} to=${event.toIndex} items=${event.itemCount} byId=$onReelsById +$added")
        }
    }

    override fun onInterrupt() = Unit

    private fun maybeBrake(pkg: String) {
        if (brake.isShowing || !ProGate.unlocked(store)) return
        val total = store.total()
        val target = store.currentTarget()
        if (!ReelBrake.shouldBrake(total, target, store.extraReelsToday, store.reelBrakeEnabled)) return
        showBrake(pkg, total, target)
    }

    private fun showBrake(pkg: String?, total: Int, target: Int) {
        store.track("brake_shown")
        brake.show(
            packageName = pkg,
            total = total,
            target = target,
            onDone = {
                store.track("brake_done")
                performGlobalAction(GLOBAL_ACTION_HOME)
            },
            onMore = {
                store.addExtraReels(ReelBrake.EXTRA_REELS)
                store.track("brake_more")
            },
        )
    }

    /** Shows the brake on demand, so the user can see what it looks like before they ever hit the limit. */
    fun previewBrake() {
        if (!brake.isShowing) showBrake(null, store.total(), store.currentTarget())
    }

    /** Redraw the home-screen widget at most once every 1.5 s, so a fast scroller does not flood the launcher. */
    private fun scheduleWidgetRefresh() {
        if (widgetRefreshPending) return
        widgetRefreshPending = true
        handler.postDelayed({
            widgetRefreshPending = false
            ReelWidgetProvider.refresh(this)
        }, WIDGET_REFRESH_DELAY_MS)
    }

    private fun isOnReelsById(pkg: String, rule: AppRule, now: Long, force: Boolean): Boolean {
        val last = lastIdCheckMs[pkg] ?: Long.MIN_VALUE / 2
        if (!force && now - last < ID_CHECK_INTERVAL_MS) return onReelsByIdCache[pkg] ?: false

        lastIdCheckMs[pkg] = now
        val root = rootInActiveWindow
        val result = root != null && root.packageName?.toString() == pkg &&
            rule.reelsViewIds.any { root.findAccessibilityNodeInfosByViewId(it).isNotEmpty() }
        onReelsByIdCache[pkg] = result
        return result
    }

    /**
     * Scroll events decide; other events reuse the last answer for a few seconds so that the constant
     * stream of content updates on a reels screen does not end the session.
     */
    private fun isOnReelsByPager(pkg: String, event: AccessibilityEvent, kind: EventKind, now: Long): Boolean {
        if (kind != EventKind.SCROLL) return now < (pagerUntilMs[pkg] ?: 0L)

        val last = lastPagerCheckMs[pkg] ?: Long.MIN_VALUE / 2
        val verdict = if (now - last < PAGER_CHECK_INTERVAL_MS) {
            pagerVerdict[pkg] ?: false
        } else {
            lastPagerCheckMs[pkg] = now
            val source = event.source
            val result = event.fromIndex >= 0 && source != null && sourceLooksLikePager(source)
            @Suppress("DEPRECATION")
            source?.recycle() // needed below API 33, a no-op above
            pagerVerdict[pkg] = result
            result
        }
        if (verdict) {
            pagerUntilMs[pkg] = now + PAGER_HOLD_MS
            overlay.show(store.total()) // reels screen found in an app with no rule of its own
        }
        return verdict
    }

    private fun sourceLooksLikePager(source: AccessibilityNodeInfo): Boolean {
        val screen = resources.displayMetrics
        val bounds = Rect()
        source.getBoundsInScreen(bounds)
        val childHeights = ArrayList<Int>()
        val childBounds = Rect()
        for (i in 0 until minOf(source.childCount, MAX_CHILDREN_TO_INSPECT)) {
            val child = source.getChild(i) ?: continue
            child.getBoundsInScreen(childBounds)
            childHeights.add(childBounds.height())
            @Suppress("DEPRECATION")
            child.recycle()
        }
        return PagerHeuristic.looksLikeFullScreenPager(
            containerWidth = bounds.width(),
            containerHeight = bounds.height(),
            screenWidth = screen.widthPixels,
            screenHeight = screen.heightPixels,
            childHeights = childHeights,
        )
    }

    /** Debug aid: logs each view ID the first time it appears, so the real reels-screen IDs can be found. */
    private fun dumpNewIds(pkg: String, now: Long) {
        val last = lastDumpMs[pkg] ?: Long.MIN_VALUE / 2
        if (now - last < DUMP_INTERVAL_MS) return
        lastDumpMs[pkg] = now

        val root = rootInActiveWindow ?: return
        if (root.packageName?.toString() != pkg) return
        val ids = HashSet<String>()
        collectIds(root, ids, 0)
        val seen = seenIds.getOrPut(pkg) { HashSet() }
        for (id in ids) if (seen.add(id)) store.log("ID $id")
    }

    private fun collectIds(node: AccessibilityNodeInfo, out: MutableSet<String>, depth: Int) {
        if (depth > MAX_TREE_DEPTH) return
        node.viewIdResourceName?.let { out.add(it) }
        for (i in 0 until node.childCount) {
            val child = node.getChild(i) ?: continue
            collectIds(child, out, depth + 1)
            @Suppress("DEPRECATION")
            child.recycle() // needed below API 33, a no-op above
        }
    }

    companion object {
        /** The running service, so the app screen can ask it to show the Reel Brake preview. Null when counting is off. */
        @Volatile
        var instance: ReelAccessibilityService? = null

        const val ID_CHECK_INTERVAL_MS = 400L
        const val PAGER_CHECK_INTERVAL_MS = 120L
        const val PAGER_HOLD_MS = 3000L
        const val DUMP_INTERVAL_MS = 2000L
        const val WIDGET_REFRESH_DELAY_MS = 1500L
        const val MAX_TREE_DEPTH = 40
        const val MAX_CHILDREN_TO_INSPECT = 8

        /** System surfaces whose scrolling is never a reels feed. */
        val IGNORED_PACKAGES = setOf("com.android.systemui", "android")
    }
}
