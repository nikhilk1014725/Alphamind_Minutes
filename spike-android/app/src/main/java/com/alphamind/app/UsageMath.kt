package com.alphamind.app

import java.util.Locale
import kotlin.math.floor
import kotlin.math.roundToInt

/**
 * The "your numbers" maths. Everything is worked out from the hours the user typed in,
 * never from a fixed example. 8 hours a day comes out at 121 days a year.
 */
object UsageMath {
    /** People move on to a new reel or video about this often. Used for every reels-per-day figure. */
    const val SECONDS_PER_REEL = 29

    const val DEFAULT_HOURS = 2.0f
    const val MIN_HOURS = 0.5f
    const val MAX_HOURS = 12f
    const val HOURS_STEP = 0.5f

    fun reelsPerDay(hoursPerDay: Float): Int = (hoursPerDay * 3600f / SECONDS_PER_REEL).roundToInt()

    /** Whole 24-hour days spent per year, rounded down so we never overstate. */
    fun daysPerYear(hoursPerDay: Float): Int = floor(hoursPerDay.toDouble() * 365.0 / 24.0).toInt()

    fun hoursPerYear(hoursPerDay: Float): Int = (hoursPerDay * 365f).roundToInt()

    fun reelsPerYear(hoursPerDay: Float): Int = reelsPerDay(hoursPerDay) * 365

    /** Days a year won back by cutting the habit by [share] (half by default). */
    fun winBackDays(hoursPerDay: Float, share: Double = 0.5): Int = floor(daysPerYear(hoursPerDay) * share).toInt()

    fun formatHours(hours: Float): String =
        if (hours % 1f == 0f) hours.toInt().toString() else String.format(Locale.US, "%.1f", hours)
}

/**
 * Indian digit grouping: 362445 becomes 3,62,445. Written out by hand because the JVM and Android
 * disagree on how to group digits for this locale.
 */
fun Int.inIndianGrouping(): String {
    val digits = kotlin.math.abs(this).toString()
    val grouped = if (digits.length <= 3) {
        digits
    } else {
        val head = digits.dropLast(3).reversed().chunked(2).joinToString(",").reversed()
        "$head,${digits.takeLast(3)}"
    }
    return if (this < 0) "-$grouped" else grouped
}
