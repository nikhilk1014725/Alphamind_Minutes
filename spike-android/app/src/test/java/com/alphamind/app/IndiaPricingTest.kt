package com.alphamind.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class IndiaPricingTest {

    @Test
    fun priceListIsTheOneTheOwnerChose() {
        assertEquals(199, IndiaPricing.price(PlanKind.YEARLY))
        assertEquals(49, IndiaPricing.price(PlanKind.MONTHLY))
        assertEquals(599, IndiaPricing.price(PlanKind.LIFETIME))
        assertEquals(7, IndiaPricing.TRIAL_DAYS)
    }

    @Test
    fun savingsAreWorkedOutNotInvented() {
        assertEquals(17, IndiaPricing.yearlyPerMonth()) // 199 / 12 = 16.6
        assertEquals(66, IndiaPricing.yearlySavingsPercent()) // 1 - 199 / 588
        assertEquals(3, IndiaPricing.lifetimeInYears()) // 599 / 199 = 3.0
    }

    @Test
    fun onlySubscriptionsHaveATrial() {
        assertTrue(IndiaPricing.hasTrial(PlanKind.YEARLY))
        assertTrue(IndiaPricing.hasTrial(PlanKind.MONTHLY))
        assertFalse(IndiaPricing.hasTrial(PlanKind.LIFETIME))
    }

    @Test
    fun everyPlanHasItsOwnProductId() {
        val ids = PlanKind.values().map { IndiaPricing.productId(it) }
        assertEquals(ids.distinct(), ids)
        assertEquals("₹199", IndiaPricing.rupees(199))
    }
}
