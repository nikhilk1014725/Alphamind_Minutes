package com.alphamind.app

import android.app.Activity
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.provider.Settings
import android.view.ViewGroup
import android.widget.LinearLayout

object Permissions {

    fun isServiceEnabled(context: Context): Boolean {
        val me = ComponentName(context, ReelAccessibilityService::class.java).flattenToString()
        val enabled = Settings.Secure.getString(context.contentResolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES)
        return enabled?.split(':')?.any { it.equals(me, ignoreCase = true) } == true
    }

    /** Google Play requires this explanation before sending the user to Accessibility settings. */
    fun showDisclosure(activity: Activity) {
        activity.showSheet(
            title = "Why AlphaMind needs Accessibility",
            message = "Android only lets an app notice swipes in other apps through its Accessibility Service. That is all I use it for.",
        ) { sheet, close ->
            sheet.addView(activity.sheetLine("✓", Palette.mint, "Sees which app and screen is open"), lp(activity, 12))
            sheet.addView(activity.sheetLine("✓", Palette.mint, "Sees how far you scroll, to count each reel"), lp(activity, 0))
            sheet.addView(activity.sheetLine("✕", Palette.coral, "Never reads your messages, posts or passwords"), lp(activity, 0))
            sheet.addView(activity.sheetLine("✕", Palette.coral, "Nothing you see on screen leaves your phone"), lp(activity, 0))
            sheet.addView(activity.sheetButton("Continue to settings", filled = true) {
                close()
                activity.startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS))
            }, lp(activity, 18))
            sheet.addView(activity.sheetButton("Not now", filled = false) { close() }, lp(activity, 10))
        }
    }

    private fun lp(activity: Activity, topDp: Int) = LinearLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT,
    ).apply { topMargin = activity.dp(topDp) }
}
