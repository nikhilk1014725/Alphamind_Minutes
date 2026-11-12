package com.alphamind.app

/** AlphaMind colours: a deep indigo night sky with soft candy accents. */
object Palette {
    val bgTop = 0xFF1A1438.toInt()
    val bgBottom = 0xFF33226F.toInt()
    val card = 0x22FFFFFF
    val cardStroke = 0x33FFFFFF
    val text = 0xFFFFFFFF.toInt()
    val textDim = 0xFFC9BFF5.toInt()
    val mint = 0xFF7CF5C8.toInt()
    val pink = 0xFFFF9EC4.toInt()
    val lavender = 0xFFB9A7FF.toInt()
    val amber = 0xFFFFC27A.toInt()
    val coral = 0xFFFF7A8A.toInt()
    val ash = 0xFFA79CB5.toInt()
}

/** How the brain feels, from today's reel total. */
enum class BrainMood(val title: String, val caption: String, val bodyColor: Int, val accent: Int) {
    FRESH("Fresh", "Feeling fresh!", 0xFFFF9EC4.toInt(), Palette.mint),
    TIRED("Sleepy", "Getting sleepy...", 0xFFFFB48A.toInt(), Palette.amber),
    CRACKING("Cracking", "Ouch, I'm cracking!", 0xFFFF8E8E.toInt(), Palette.coral),
    FRIED("Fried", "Totally fried!", 0xFFA79CB5.toInt(), Palette.ash);

    companion object {
        const val DEFAULT_GOAL = 200

        /** Mood for today's count against the user's own daily goal: sleepy at 20%, cracking at 50%, fried at 100%. */
        fun forCount(count: Int, goal: Int = DEFAULT_GOAL): BrainMood {
            val g = goal.coerceAtLeast(10)
            return when {
                count < g / 5 -> FRESH
                count < g / 2 -> TIRED
                count < g -> CRACKING
                else -> FRIED
            }
        }

        /** Brain health as a percentage: 100 with no reels, 0 once the daily goal is used up. */
        fun healthPercent(count: Int, goal: Int = DEFAULT_GOAL): Int =
            (100 - count * 100 / goal.coerceAtLeast(10)).coerceIn(0, 100)
    }
}
