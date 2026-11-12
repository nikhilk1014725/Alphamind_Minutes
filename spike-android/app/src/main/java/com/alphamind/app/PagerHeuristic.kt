package com.alphamind.app

/**
 * App-independent test for "this scrolling list is a full-screen vertical pager", which is how
 * Reels, Shorts, TikTok, Spotlight and similar feeds are built: one screen-sized video per page.
 * A normal feed shows several small items at once, so it fails the child-height check.
 * Pure geometry, no Android types, so it can be unit tested on the JVM.
 */
object PagerHeuristic {

    private const val MIN_HEIGHT_SHARE = 0.7
    private const val MIN_WIDTH_SHARE = 0.9
    private const val MAX_CHILDREN = 4
    private const val PAGE_SHARE = 0.9

    fun looksLikeFullScreenPager(
        containerWidth: Int,
        containerHeight: Int,
        screenWidth: Int,
        screenHeight: Int,
        childHeights: List<Int>,
    ): Boolean {
        if (containerHeight < screenHeight * MIN_HEIGHT_SHARE) return false
        if (containerWidth < screenWidth * MIN_WIDTH_SHARE) return false
        if (childHeights.isEmpty() || childHeights.size > MAX_CHILDREN) return false
        return childHeights.any { it >= containerHeight * PAGE_SHARE }
    }
}
