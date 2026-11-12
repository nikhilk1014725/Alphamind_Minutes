package com.alphamind.app

import android.content.Context
import java.io.File
import java.text.SimpleDateFormat
import java.time.LocalDate
import java.util.Date
import java.util.Locale

/** Per-day, per-app counts plus a small debug log. Service and activity run in one process, so prefs stay in sync. */
class CountStore(context: Context) {

    private val prefs = context.getSharedPreferences("alphamind_counts", Context.MODE_PRIVATE)
    private val logFile = File(context.filesDir, "spike-debug.log")

    var debug: Boolean
        get() = prefs.getBoolean(KEY_DEBUG, false)
        set(value) = prefs.edit().putBoolean(KEY_DEBUG, value).apply()

    fun add(packageName: String, n: Int) {
        val key = key(packageName)
        prefs.edit().putInt(key, prefs.getInt(key, 0) + n).apply()
    }

    /** How many reels a day the user is aiming for at most. The brain's mood is measured against this. */
    var dailyGoal: Int
        get() = prefs.getInt(KEY_GOAL, BrainMood.DEFAULT_GOAL)
        set(value) = prefs.edit().putInt(KEY_GOAL, value.coerceAtLeast(10)).apply()

    var onboarded: Boolean
        get() = prefs.getBoolean(KEY_ONBOARDED, false)
        set(value) = prefs.edit().putBoolean(KEY_ONBOARDED, value).apply()

    /** Hours a day the user says they spend on reels and shorts. 0 means they have not answered yet. */
    var hoursPerDay: Float
        get() = prefs.getFloat(KEY_HOURS, 0f)
        set(value) = prefs.edit().putFloat(KEY_HOURS, value).apply()

    /** Reels a day implied by [hoursPerDay], or by the default two hours if unanswered. */
    val reelsPerDayEstimate: Int
        get() = UsageMath.reelsPerDay(hoursPerDay.takeIf { it > 0f } ?: UsageMath.DEFAULT_HOURS)

    /** True once the user has bought Pro. Set by the billing code, never by the paywall screen itself. */
    var isPro: Boolean
        get() = prefs.getBoolean(KEY_PRO, false)
        set(value) = prefs.edit().putBoolean(KEY_PRO, value).apply()

    /** Whether Reel Brake pauses the user at their target. On by default. */
    var reelBrakeEnabled: Boolean
        get() = prefs.getBoolean(KEY_BRAKE, true)
        set(value) = prefs.edit().putBoolean(KEY_BRAKE, value).apply()

    /** Extra reels the user chose to keep going for today, after a brake. Resets every day. */
    val extraReelsToday: Int get() = prefs.getInt("extra|${today()}", 0)

    fun addExtraReels(n: Int) {
        prefs.edit().putInt("extra|${today()}", extraReelsToday + n).apply()
    }

    /** Starts the weekly step-down plan today, from the user's current habit. */
    fun startPlan(today: LocalDate = LocalDate.now()) {
        prefs.edit().putInt(KEY_PLAN_START, reelsPerDayEstimate).putLong(KEY_PLAN_DAY, today.toEpochDay()).apply()
    }

    /** What the user should stay under today: this week's step of the plan, or the final goal if there is no plan. */
    fun currentTarget(today: LocalDate = LocalDate.now()): Int {
        val day = prefs.getLong(KEY_PLAN_DAY, 0L)
        if (day == 0L) return dailyGoal
        return PlanBuilder.targetOn(prefs.getInt(KEY_PLAN_START, dailyGoal), dailyGoal, LocalDate.ofEpochDay(day), today)
    }

    var reasonAnswer: String
        get() = prefs.getString(KEY_REASON, "") ?: ""
        set(value) = prefs.edit().putString(KEY_REASON, value).apply()

    /** Where the user last dropped the floating badge, in pixels from the top-left. -1 means "never moved". */
    val overlayX: Int get() = prefs.getInt(KEY_OVERLAY_X, -1)
    val overlayY: Int get() = prefs.getInt(KEY_OVERLAY_Y, -1)

    fun saveOverlayPosition(x: Int, y: Int) {
        prefs.edit().putInt(KEY_OVERLAY_X, x).putInt(KEY_OVERLAY_Y, y).apply()
    }

    /** Today's count for every app that has counted at least one reel, keyed by package name. */
    fun todayCounts(): Map<String, Int> {
        val prefix = "${today()}|"
        return prefs.all.entries
            .filter { it.key.startsWith(prefix) && it.value is Int }
            .associate { it.key.removePrefix(prefix) to (it.value as Int) }
    }

    fun total(): Int = todayCounts().values.sum()

    fun resetToday() {
        val prefix = "${today()}|"
        val editor = prefs.edit()
        prefs.all.keys.filter { it.startsWith(prefix) }.forEach { editor.remove(it) }
        editor.remove("extra|${today()}")
        editor.apply()
    }

    @Synchronized
    fun log(line: String) {
        val stamp = SimpleDateFormat("HH:mm:ss.SSS", Locale.US).format(Date())
        if (logFile.exists() && logFile.length() > MAX_LOG_BYTES) {
            val keep = logFile.readLines().takeLast(KEEP_LINES)
            logFile.writeText(keep.joinToString("\n", postfix = "\n"))
        }
        logFile.appendText("$stamp $line\n")
    }

    @Synchronized
    fun readLog(maxLines: Int): String =
        if (logFile.exists()) logFile.readLines().takeLast(maxLines).joinToString("\n") else ""

    @Synchronized
    fun clearLog() {
        logFile.delete()
    }

    private fun key(packageName: String) = "${today()}|$packageName"

    private fun today(): String = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())

    private companion object {
        const val KEY_DEBUG = "debug"
        const val KEY_GOAL = "daily_goal"
        const val KEY_ONBOARDED = "onboarded"
        const val KEY_BRAKE = "reel_brake_enabled"
        const val KEY_HOURS = "hours_per_day"
        const val KEY_PRO = "is_pro"
        const val KEY_PLAN_START = "plan_start_per_day"
        const val KEY_PLAN_DAY = "plan_start_day"
        const val KEY_REASON = "answer_reason"
        const val KEY_OVERLAY_X = "overlay_x"
        const val KEY_OVERLAY_Y = "overlay_y"
        const val MAX_LOG_BYTES = 64 * 1024L
        const val KEEP_LINES = 200
    }
}
