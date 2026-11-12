package com.alphamind.app

enum class CountStrategy {
    /** Count each new, higher pager index seen on the reels screen. Most accurate when the app reports indexes. */
    PAGE_INDEX,

    /** Count the first scroll event after a quiet gap. Fallback when the app reports no usable index. */
    SCROLL_DEBOUNCE,
}

data class AppRule(
    val packageName: String,
    val label: String,
    /** View IDs that exist only while the reels/shorts screen is open. Any one match means "on reels". */
    val reelsViewIds: List<String>,
    val strategy: CountStrategy = CountStrategy.PAGE_INDEX,
    /** Used by SCROLL_DEBOUNCE: scroll events closer together than this belong to one swipe. */
    val quietGapMs: Long = 600,
)

/**
 * Detection rules. In the real app these come from remote config so a fix ships without an app update.
 *
 * The view IDs below are CANDIDATES, not confirmed. Instagram and YouTube rename them between versions.
 * Turn on "Debug log" in the spike app, open the reels screen, and read the "ID " lines to find the real ones.
 */
object DefaultRules {
    val all = listOf(
        AppRule(
            packageName = "com.google.android.youtube",
            label = "YouTube Shorts",
            reelsViewIds = listOf(
                "com.google.android.youtube:id/reel_recycler",
                "com.google.android.youtube:id/reel_player_page_container",
            ),
        ),
        AppRule(
            packageName = "com.instagram.android",
            label = "Instagram Reels",
            reelsViewIds = listOf(
                "com.instagram.android:id/clips_viewer_view_pager",
                "com.instagram.android:id/clips_swipe_refresh_container",
            ),
        ),
        // Learning mode: the badge shows when these apps open, but nothing is counted yet because the
        // reels-screen view IDs are not known. Turn on the debug log, open the reels screen, and add the IDs.
        AppRule(packageName = "com.facebook.katana", label = "Facebook Reels", reelsViewIds = emptyList()),
        AppRule(packageName = "com.snapchat.android", label = "Snapchat Spotlight", reelsViewIds = emptyList()),
    )

    val byPackage: Map<String, AppRule> = all.associateBy { it.packageName }

    /** Used for every app that has no rule of its own, together with [PagerHeuristic]. */
    val generic = AppRule(packageName = "*", label = "Any app", reelsViewIds = emptyList())
}
