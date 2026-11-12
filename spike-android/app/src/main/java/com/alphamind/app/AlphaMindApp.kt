package com.alphamind.app

import android.app.Application

class AlphaMindApp : Application() {
    override fun onCreate() {
        super.onCreate()
        // Real payments switch on only when a RevenueCat key was supplied at build time.
        val key = BuildConfig.REVENUECAT_API_KEY
        if (key.isNotBlank()) Billing.gateway = RevenueCatBilling(this, key, CountStore(this))
    }
}
