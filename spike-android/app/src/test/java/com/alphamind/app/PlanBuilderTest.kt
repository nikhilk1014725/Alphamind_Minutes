package com.alphamind.app

import java.time.LocalDate
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class PlanBuilderTest {

    private val start = LocalDate.of(2026, 10, 28)

    @Test
    fun stepsDownWeeklyAndEndsOnTheGoal() {
        val plan = PlanBuilder.build(startPerDay = 250, goal = 120, today = start)
        assertEquals(listOf(205, 165, 120), plan.weeks.map { it.reelsPerDay })
        assertEquals(LocalDate.of(2026, 11, 18), plan.finishDate)
    }

    @Test
    fun weeksStartSevenDaysApart() {
        val plan = PlanBuilder.build(250, 120, start)
        assertEquals(listOf(start, start.plusDays(7), start.plusDays(14)), plan.weeks.map { it.startsOn })
    }

    @Test
    fun everyWeekIsLowerThanTheLastAndNeverBelowTheGoal() {
        for (habit in listOf(60, 248, 500, 993)) {
            for (goal in GoalAdvisor.suggestions(habit)) {
                val reels = PlanBuilder.build(habit, goal, start).weeks.map { it.reelsPerDay }
                assertEquals("$habit -> $goal", reels.sortedDescending(), reels)
                assertEquals(goal, reels.last())
                assertTrue(reels.all { it >= goal })
            }
        }
    }

    @Test
    fun noWeekCutsMoreThanAFifthOfTheHabitByMuch() {
        val habit = 993
        val reels = listOf(habit) + PlanBuilder.build(habit, 300, start).weeks.map { it.reelsPerDay }
        reels.zipWithNext().forEach { (a, b) -> assertTrue("cut $a -> $b", a - b <= habit * 0.2 + 5) }
    }

    @Test
    fun aTinyGapStillTakesAtLeastTwoWeeks() {
        val plan = PlanBuilder.build(100, 95, start)
        assertEquals(2, plan.weeks.size)
        assertEquals(95, plan.weeks.last().reelsPerDay)
    }

    @Test
    fun aGoalAboveTheHabitIsJustOneWeekAtTheGoal() {
        val plan = PlanBuilder.build(100, 150, start)
        assertEquals(1, plan.weeks.size)
        assertEquals(150, plan.weeks.single().reelsPerDay)
    }

    @Test
    fun theTargetMovesDownEachWeekAndStaysAtTheGoal() {
        fun on(days: Long) = PlanBuilder.targetOn(250, 120, start, start.plusDays(days))
        assertEquals(205, on(0))
        assertEquals(205, on(6))
        assertEquals(165, on(7))
        assertEquals(120, on(14))
        assertEquals(120, on(21))
        assertEquals(120, on(200))
        assertEquals(205, on(-3)) // before the start date
    }
}
