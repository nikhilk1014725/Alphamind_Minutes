package com.alphamind.app

import android.app.Activity

class PurchaseResult(val purchased: Boolean, val message: String)

/**
 * The one place the paywall talks to payments. The paywall never charges anyone itself.
 * To go live, write a gateway that wraps the RevenueCat SDK (which drives Google Play Billing)
 * and assign it to [Billing.gateway]. See ALPHAMIND_PLAN.md section 13 for the steps.
 */
interface BillingGateway {
    fun purchase(activity: Activity, kind: PlanKind, onResult: (PurchaseResult) -> Unit)
    fun restore(activity: Activity, onResult: (PurchaseResult) -> Unit)
}

/** Stand-in until RevenueCat is connected. It charges nothing and says so. */
object PlaceholderBilling : BillingGateway {
    private const val NOT_LIVE = "Payments are not switched on in this test build, so nothing was charged. " +
        "Once RevenueCat is connected, this button opens Google's purchase sheet."

    override fun purchase(activity: Activity, kind: PlanKind, onResult: (PurchaseResult) -> Unit) =
        onResult(PurchaseResult(purchased = false, message = NOT_LIVE))

    override fun restore(activity: Activity, onResult: (PurchaseResult) -> Unit) =
        onResult(PurchaseResult(purchased = false, message = "Nothing to restore yet. $NOT_LIVE"))
}

object Billing {
    var gateway: BillingGateway = PlaceholderBilling
}
