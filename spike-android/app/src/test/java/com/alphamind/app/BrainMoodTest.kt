package com.alphamind.app

import org.junit.Assert.assertEquals
import org.junit.Test

class BrainMoodTest {

    @Test
    fun moodFollowsTheDailyCount() {
        assertEquals(BrainMood.FRESH, BrainMood.forCount(0))
        assertEquals(BrainMood.FRESH, BrainMood.forCount(39))
        assertEquals(BrainMood.TIRED, BrainMood.forCount(40))
        assertEquals(BrainMood.TIRED, BrainMood.forCount(99))
        assertEquals(BrainMood.CRACKING, BrainMood.forCount(100))
        assertEquals(BrainMood.CRACKING, BrainMood.forCount(199))
        assertEquals(BrainMood.FRIED, BrainMood.forCount(200))
        assertEquals(BrainMood.FRIED, BrainMood.forCount(5000))
    }

    @Test
    fun moodScalesWithAPersonalGoal() {
        // Goal 50: sleepy at 10, cracking at 25, fried at 50.
        assertEquals(BrainMood.FRESH, BrainMood.forCount(9, goal = 50))
        assertEquals(BrainMood.TIRED, BrainMood.forCount(10, goal = 50))
        assertEquals(BrainMood.CRACKING, BrainMood.forCount(25, goal = 50))
        assertEquals(BrainMood.FRIED, BrainMood.forCount(50, goal = 50))
        assertEquals(50, BrainMood.healthPercent(25, goal = 50))
    }

    @Test
    fun healthFallsFromFullToZeroAndStaysThere() {
        assertEquals(100, BrainMood.healthPercent(0))
        assertEquals(50, BrainMood.healthPercent(100))
        assertEquals(0, BrainMood.healthPercent(200))
        assertEquals(0, BrainMood.healthPercent(900))
    }
}
