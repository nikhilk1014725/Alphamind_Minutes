package com.alphamind.app

/**
 * Reel Brake: when today's count reaches the user's target, a calm full-screen pause appears.
 * The user can stop ("I'm done for now") or earn a few more reels after the pause.
 * Pure rules, so they can be tested without a phone.
 */
object ReelBrake {
    /** How long the breathing pause lasts before "more reels" unlocks. */
    const val PAUSE_SECONDS = 10

    /** Reels granted each time the user chooses to keep going. */
    const val EXTRA_REELS = 5

    /** The brake fires once the count reaches the target plus any extra reels already granted today. */
    fun shouldBrake(total: Int, target: Int, extraGranted: Int, enabled: Boolean): Boolean =
        enabled && total >= target + extraGranted
}

/** Pro features are open in debug builds so they can be tested; in release they need a purchase. */
object ProGate {
    fun unlocked(store: CountStore): Boolean = store.isPro || BuildConfig.DEBUG
}
