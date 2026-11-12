package com.alphamind.app

/**
 * Funnel events for the onboarding and paywall. For now they only go to the local debug log.
 * To go live, forward them to Firebase Analytics from this one function.
 *
 * Rules for every event: no reel counts, no app names, no exact hours, nothing that identifies a person.
 * Send buckets ("2-4") and step names only.
 */
fun CountStore.track(event: String, vararg params: Pair<String, String>) {
    if (debug) log("EVENT $event ${params.joinToString(" ") { "${it.first}=${it.second}" }}".trim())
}

/** Coarse bucket for the hours answer, so analytics never holds a person's exact number. */
fun hoursBucket(hours: Float): String = when {
    hours < 1f -> "under_1"
    hours < 2f -> "1_to_2"
    hours < 4f -> "2_to_4"
    hours < 6f -> "4_to_6"
    else -> "6_plus"
}
