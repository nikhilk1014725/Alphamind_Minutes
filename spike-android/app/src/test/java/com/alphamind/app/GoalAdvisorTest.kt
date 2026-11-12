package com.alphamind.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class GoalAdvisorTest {

    @Test
    fun suggestionsAreThreeCutsRoundedToTens() {
        assertEquals(listOf(190, 120, 70), GoalAdvisor.suggestions(248))
        assertEquals(listOf(80, 60, 30), GoalAdvisor.suggestions(110))
        assertEquals(listOf(740, 500, 300), GoalAdvisor.suggestions(993))
    }

    @Test
    fun suggestionsNeverDropBelowTenAndNeverRepeat() {
        val tiny = GoalAdvisor.suggestions(5)
        assertTrue(tiny.all { it >= 10 })
        assertEquals(tiny.distinct(), tiny)
    }

    @Test
    fun everySuggestionIsBelowTheCurrentHabit() {
        for (hours in listOf(0.5f, 2f, 4f, 8f, 12f)) {
            val habit = UsageMath.reelsPerDay(hours)
            assertTrue("$hours h", GoalAdvisor.suggestions(habit).all { it < habit })
        }
    }

    @Test
    fun minutesFollowTheTwentyNineSecondRate() {
        assertEquals(29, GoalAdvisor.minutesFor(60))
        assertEquals(0, GoalAdvisor.minutesFor(0))
        assertEquals(120, GoalAdvisor.minutesFor(248)) // two hours of reels
    }

    @Test
    fun durationsReadNaturally() {
        assertEquals("58 minutes", GoalAdvisor.durationText(58))
        assertEquals("1 h 0 min", GoalAdvisor.durationText(60))
        assertEquals("4 h 2 min", GoalAdvisor.durationText(242))
    }

    @Test
    fun everyReasonHasItsOwnLine() {
        val lines = GoalAdvisor.reasonOptions.map { GoalAdvisor.reasonLine(it) }
        assertEquals(lines.distinct(), lines)
        assertEquals("Let's get you set up.", GoalAdvisor.reasonLine(""))
    }
}
