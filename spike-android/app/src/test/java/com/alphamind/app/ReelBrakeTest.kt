package com.alphamind.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ReelBrakeTest {

    @Test
    fun brakesExactlyWhenTheTargetIsReached() {
        assertFalse(ReelBrake.shouldBrake(total = 119, target = 120, extraGranted = 0, enabled = true))
        assertTrue(ReelBrake.shouldBrake(total = 120, target = 120, extraGranted = 0, enabled = true))
        assertTrue(ReelBrake.shouldBrake(total = 140, target = 120, extraGranted = 0, enabled = true))
    }

    @Test
    fun extraReelsPushTheNextBrakeBack() {
        val extra = ReelBrake.EXTRA_REELS
        assertFalse(ReelBrake.shouldBrake(total = 120 + extra - 1, target = 120, extraGranted = extra, enabled = true))
        assertTrue(ReelBrake.shouldBrake(total = 120 + extra, target = 120, extraGranted = extra, enabled = true))
    }

    @Test
    fun grantingExtrasTwiceNeedsTwiceTheReels() {
        val extra = ReelBrake.EXTRA_REELS * 2
        assertFalse(ReelBrake.shouldBrake(total = 129, target = 120, extraGranted = extra, enabled = true))
        assertTrue(ReelBrake.shouldBrake(total = 130, target = 120, extraGranted = extra, enabled = true))
    }

    @Test
    fun switchedOffNeverBrakes() {
        assertFalse(ReelBrake.shouldBrake(total = 999, target = 120, extraGranted = 0, enabled = false))
    }

    @Test
    fun pauseAndGrantAreSmallAndFixed() {
        assertEquals(10, ReelBrake.PAUSE_SECONDS)
        assertEquals(5, ReelBrake.EXTRA_REELS)
    }
}
