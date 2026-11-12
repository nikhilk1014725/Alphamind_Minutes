package com.alphamind.app

import kotlin.math.roundToInt

enum class PlanKind { YEARLY, MONTHLY, LIFETIME }

/**
 * India price list for AlphaMind Pro, in rupees. These are display prices for now.
 * Once Google Play Billing is live, show the price Play returns for each product instead,
 * so the screen can never disagree with what the user is charged.
 */
object IndiaPricing {
    const val TRIAL_DAYS = 7

    const val YEARLY = 199
    const val MONTHLY = 49
    const val LIFETIME = 599

    /** Product IDs to create in Play Console (two subscriptions with a trial offer, one one-time product). */
    fun productId(kind: PlanKind): String = when (kind) {
        PlanKind.YEARLY -> "alphamind_pro_yearly"
        PlanKind.MONTHLY -> "alphamind_pro_monthly"
        PlanKind.LIFETIME -> "alphamind_pro_lifetime"
    }

    fun price(kind: PlanKind): Int = when (kind) {
        PlanKind.YEARLY -> YEARLY
        PlanKind.MONTHLY -> MONTHLY
        PlanKind.LIFETIME -> LIFETIME
    }

    /** Lifetime is a one-time purchase, so it has no free trial. */
    fun hasTrial(kind: PlanKind): Boolean = kind != PlanKind.LIFETIME

    fun rupees(amount: Int): String = "₹$amount"

    fun yearlyPerMonth(): Int = (YEARLY / 12.0).roundToInt()

    /** How much cheaper the yearly plan is than twelve monthly payments. */
    fun yearlySavingsPercent(): Int = ((1.0 - YEARLY / (MONTHLY * 12.0)) * 100).roundToInt()

    /** Years of the yearly plan that the lifetime price equals. */
    fun lifetimeInYears(): Int = (LIFETIME / YEARLY.toDouble()).roundToInt()
}
