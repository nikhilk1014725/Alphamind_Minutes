package com.alphamind.app

import java.time.LocalDate
import java.time.temporal.ChronoUnit
import kotlin.math.ceil
import kotlin.math.roundToInt

data class PlanWeek(val number: Int, val startsOn: LocalDate, val reelsPerDay: Int)

data class Plan(val startPerDay: Int, val goal: Int, val startsOn: LocalDate, val weeks: List<PlanWeek>) {
    /** The day after the last week: by then the user has lived a full week at the goal. */
    val finishDate: LocalDate get() = startsOn.plusDays(weeks.size * 7L)
}

/**
 * Steps the daily reel count down from today's habit to the goal, one small cut a week.
 * No week cuts more than a fifth of the starting habit, so the plan stays believable.
 */
object PlanBuilder {
    private const val MAX_CUT_PER_WEEK = 0.2
    private const val MIN_WEEKS = 2
    private const val MAX_WEEKS = 8

    fun build(startPerDay: Int, goal: Int, today: LocalDate): Plan {
        val g = goal.coerceAtLeast(1)
        val s = maxOf(startPerDay, g)
        val gap = s - g
        val count = if (gap == 0) 1 else ceil(gap / (s * MAX_CUT_PER_WEEK)).toInt().coerceIn(MIN_WEEKS, MAX_WEEKS)
        val weeks = (1..count).map { i ->
            val target = if (i == count) g else roundToFive(s - gap * i.toDouble() / count).coerceIn(g, s)
            PlanWeek(i, today.plusDays((i - 1) * 7L), target)
        }
        return Plan(s, g, today, weeks)
    }

    /** What the user should stay under on [today], for a plan that started on [startedOn]. */
    fun targetOn(startPerDay: Int, goal: Int, startedOn: LocalDate, today: LocalDate): Int {
        val plan = build(startPerDay, goal, startedOn)
        val daysIn = ChronoUnit.DAYS.between(startedOn, today)
        if (daysIn < 0) return plan.weeks.first().reelsPerDay
        return plan.weeks.getOrNull((daysIn / 7).toInt())?.reelsPerDay ?: plan.goal
    }

    private fun roundToFive(value: Double): Int = (value / 5.0).roundToInt() * 5
}
