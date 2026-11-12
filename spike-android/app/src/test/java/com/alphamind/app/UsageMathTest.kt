package com.alphamind.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class UsageMathTest {

    @Test
    fun eightHoursADayIsOneHundredTwentyOneDaysAYear() {
        assertEquals(121, UsageMath.daysPerYear(8f))
    }

    @Test
    fun daysFollowTheUsersOwnHours() {
        assertEquals(30, UsageMath.daysPerYear(2f)) // 30.4, rounded down
        assertEquals(60, UsageMath.daysPerYear(4f)) // 60.8
        assertEquals(7, UsageMath.daysPerYear(0.5f)) // 7.6
        assertEquals(182, UsageMath.daysPerYear(12f)) // 182.5
    }

    @Test
    fun moreHoursNeverMeansFewerDays() {
        var last = -1
        var h = UsageMath.MIN_HOURS
        while (h <= UsageMath.MAX_HOURS) {
            val d = UsageMath.daysPerYear(h)
            assertTrue("days fell at $h hours", d >= last)
            last = d
            h += UsageMath.HOURS_STEP
        }
    }

    @Test
    fun winBackIsHalfOfTheDays() {
        assertEquals(60, UsageMath.winBackDays(8f))
        assertEquals(15, UsageMath.winBackDays(2f))
    }

    @Test
    fun reelsUseOneNewReelEveryTwentyNineSeconds() {
        assertEquals(248, UsageMath.reelsPerDay(2f)) // 7200 s / 29 s
        assertEquals(993, UsageMath.reelsPerDay(8f))
        assertEquals(362_445, UsageMath.reelsPerYear(8f))
    }

    @Test
    fun hoursPerYearAndFormatting() {
        assertEquals(2920, UsageMath.hoursPerYear(8f))
        assertEquals("2", UsageMath.formatHours(2f))
        assertEquals("2.5", UsageMath.formatHours(2.5f))
        assertEquals("3,62,445", 362_445.inIndianGrouping())
    }

    @Test
    fun indianGroupingHandlesEverySize() {
        assertEquals("0", 0.inIndianGrouping())
        assertEquals("999", 999.inIndianGrouping())
        assertEquals("1,000", 1_000.inIndianGrouping())
        assertEquals("12,345", 12_345.inIndianGrouping())
        assertEquals("1,23,456", 123_456.inIndianGrouping())
        assertEquals("12,34,567", 1_234_567.inIndianGrouping())
        assertEquals("-1,000", (-1_000).inIndianGrouping())
    }
}
