package com.alphamind.app

enum class EventKind { SCROLL, CONTENT, WINDOW }

data class ScreenEvent(
    val packageName: String,
    val kind: EventKind,
    val onReelsScreen: Boolean,
    /** First visible item index reported by a scroll event, or -1 when the event has none. */
    val pageIndex: Int,
    val timeMs: Long,
)

/** Pure counting logic with no Android types, so it can be unit tested on the JVM. */
class ReelCounter(
    private val rules: Map<String, AppRule>,
    /** Rule for packages that are not in [rules]. Null means such packages are ignored. */
    private val fallback: AppRule? = null,
) {

    private class Session {
        var active = false
        var maxIndex = -1
        var lastScrollMs = Long.MIN_VALUE / 2

        fun reset() {
            active = false
            maxIndex = -1
        }
    }

    private val sessions = HashMap<String, Session>()

    /** Returns how many new reels this event completed (usually 0 or 1). */
    fun onEvent(e: ScreenEvent): Int {
        val rule = rules[e.packageName] ?: fallback ?: return 0
        val s = sessions.getOrPut(e.packageName) { Session() }

        if (!e.onReelsScreen) {
            // Feed scrolling must not end a reels session; any other event off the reels screen does.
            if (e.kind != EventKind.SCROLL) s.reset()
            return 0
        }
        if (e.kind != EventKind.SCROLL) return 0

        return when (rule.strategy) {
            CountStrategy.PAGE_INDEX -> countByIndex(s, e)
            CountStrategy.SCROLL_DEBOUNCE -> countByDebounce(s, rule, e)
        }
    }

    private fun countByIndex(s: Session, e: ScreenEvent): Int {
        if (e.pageIndex < 0) return 0
        if (!s.active) {
            // First index seen after opening reels is the starting point, not a scrolled-past reel.
            s.active = true
            s.maxIndex = e.pageIndex
            return 0
        }
        if (e.pageIndex <= s.maxIndex) return 0 // going back, or a duplicate event
        val newReels = (e.pageIndex - s.maxIndex).coerceAtMost(MAX_JUMP)
        s.maxIndex = e.pageIndex
        return newReels
    }

    private fun countByDebounce(s: Session, rule: AppRule, e: ScreenEvent): Int {
        val quiet = e.timeMs - s.lastScrollMs >= rule.quietGapMs
        s.lastScrollMs = e.timeMs
        return if (quiet) 1 else 0
    }

    private companion object {
        /** A fast fling can skip pages, but a jump bigger than this is more likely a list reset than real scrolling. */
        const val MAX_JUMP = 3
    }
}
