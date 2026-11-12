package com.alphamind.app

import android.app.Activity
import android.app.Application
import com.revenuecat.purchases.CustomerInfo
import com.revenuecat.purchases.PurchaseParams
import com.revenuecat.purchases.Purchases
import com.revenuecat.purchases.PurchasesConfiguration
import com.revenuecat.purchases.getCustomerInfoWith
import com.revenuecat.purchases.getOfferingsWith
import com.revenuecat.purchases.purchaseWith
import com.revenuecat.purchases.restorePurchasesWith

/**
 * Real payments. Google Play shows the purchase sheet, RevenueCat checks the receipt, and the app
 * unlocks Pro when RevenueCat reports the "pro" entitlement as active.
 *
 * It is switched on only when a RevenueCat public API key is set (see README_PAYMENTS in ALPHAMIND_PLAN.md).
 * With no key the app keeps [PlaceholderBilling], so nothing can be charged by accident.
 */
class RevenueCatBilling(app: Application, apiKey: String, private val store: CountStore) : BillingGateway {

    init {
        Purchases.configure(PurchasesConfiguration.Builder(app, apiKey).build())
        refreshEntitlement()
    }

    /** Asks RevenueCat who owns Pro right now, for example after a reinstall or a cancelled subscription. */
    fun refreshEntitlement() {
        Purchases.sharedInstance.getCustomerInfoWith(
            onError = { /* keep the last known state; try again next launch */ },
            onSuccess = { store.isPro = it.hasPro() },
        )
    }

    override fun purchase(activity: Activity, kind: PlanKind, onResult: (PurchaseResult) -> Unit) {
        Purchases.sharedInstance.getOfferingsWith(
            onError = { onResult(PurchaseResult(false, "Couldn't load the plans. Check your connection and try again.")) },
            onSuccess = { offerings ->
                val offering = offerings.current
                val pack = when (kind) {
                    PlanKind.YEARLY -> offering?.annual
                    PlanKind.MONTHLY -> offering?.monthly
                    PlanKind.LIFETIME -> offering?.lifetime
                }
                if (pack == null) {
                    onResult(PurchaseResult(false, "This plan isn't available yet. Please try another."))
                } else {
                    Purchases.sharedInstance.purchaseWith(
                        PurchaseParams.Builder(activity, pack).build(),
                        onError = { error, cancelled ->
                            onResult(PurchaseResult(false, if (cancelled) "No problem. You weren't charged." else error.message))
                        },
                        onSuccess = { _, info ->
                            val pro = info.hasPro()
                            store.isPro = pro
                            onResult(PurchaseResult(pro, if (pro) "Welcome to AlphaMind Pro!" else "Your purchase is being processed."))
                        },
                    )
                }
            },
        )
    }

    override fun restore(activity: Activity, onResult: (PurchaseResult) -> Unit) {
        Purchases.sharedInstance.restorePurchasesWith(
            onError = { onResult(PurchaseResult(false, "Couldn't restore right now. Please try again.")) },
            onSuccess = { info ->
                val pro = info.hasPro()
                store.isPro = pro
                onResult(PurchaseResult(pro, if (pro) "Pro restored. Welcome back!" else "No earlier purchase found for this Google account."))
            },
        )
    }

    private fun CustomerInfo.hasPro(): Boolean = entitlements[ENTITLEMENT_ID]?.isActive == true

    private companion object {
        /** The entitlement name to create in the RevenueCat dashboard. */
        const val ENTITLEMENT_ID = "pro"
    }
}
