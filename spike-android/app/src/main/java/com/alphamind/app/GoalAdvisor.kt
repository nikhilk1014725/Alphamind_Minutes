package com.alphamind.app

import kotlin.math.roundToInt

/** Turns the first-run answers into a fair starting goal. Pure logic, no Android types. */
object GoalAdvisor {

    /** Reels a day for someone who has not told us their hours yet: the default two hours. */
    val DEFAULT_ESTIMATE = UsageMath.reelsPerDay(UsageMath.DEFAULT_HOURS)

    val reasonOptions = listOf(
        "I lose track of time",
        "It hurts my sleep",
        "I can't focus or study",
        "I'm just curious",
    )

    /**
     * Three goals below the current habit: a gentle cut, a half, and a big cut. Starting near the
     * current habit keeps the goal believable, which is what makes people stick with it.
     */
    fun suggestions(estimate: Int): List<Int> =
        listOf(0.75, 0.5, 0.3)
            .map { (((estimate * it) / 10.0).roundToInt() * 10).coerceAtLeast(10) }
            .distinct()

    /** Minutes that this many reels take, at one new reel every [UsageMath.SECONDS_PER_REEL] seconds. */
    fun minutesFor(reels: Int): Int = (reels * UsageMath.SECONDS_PER_REEL / 60.0).roundToInt()

    /** "58 minutes" or "4 h 2 min": reads naturally whether the goal is small or large. */
    fun durationText(minutes: Int): String =
        if (minutes < 60) "$minutes minutes" else "${minutes / 60} h ${minutes % 60} min"

    fun reasonLine(reason: String): String = when (reason) {
        "I lose track of time" -> "Time slips away fast. Let's make it visible."
        "It hurts my sleep" -> "Better sleep starts with fewer late-night reels."
        "I can't focus or study" -> "Fewer reels means more room to focus."
        "I'm just curious" -> "Curiosity is a great start. Let's see your real numbers."
        else -> "Let's get you set up."
    }
}
