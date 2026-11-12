package com.alphamind.app

import android.animation.ValueAnimator
import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Intent
import android.graphics.Typeface
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.animation.DecelerateInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.Switch
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {

    private lateinit var store: CountStore
    private lateinit var brain: BrainView
    private lateinit var countText: TextView
    private lateinit var moodChip: TextView
    private lateinit var healthValue: TextView
    private lateinit var healthBar: ProgressPill
    private lateinit var goalText: TextView
    private lateinit var statusDot: View
    private lateinit var statusText: TextView
    private lateinit var turnOnButton: TextView
    private lateinit var appsBox: LinearLayout
    private lateinit var devBody: LinearLayout
    private lateinit var devLog: TextView

    private var shownTotal = -1
    private var shownGoal = -1
    private var shownAppsKey: String? = null // null until the first render, so the empty state is drawn too
    private var tourOffered = false
    private val handler = Handler(Looper.getMainLooper())
    private val refresh = object : Runnable {
        override fun run() {
            render()
            handler.postDelayed(this, 1000)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        store = CountStore(this)
        setContentView(buildLayout())
    }

    override fun onResume() {
        super.onResume()
        if (!store.onboarded && !tourOffered) {
            tourOffered = true
            startActivity(Intent(this, OnboardingActivity::class.java))
        }
        refresh.run()
    }

    override fun onPause() {
        handler.removeCallbacks(refresh)
        super.onPause()
    }

    // ---------------------------------------------------------------- layout

    private fun buildLayout(): View {
        val column = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(20), dp(20), dp(28))
            // Targeting API 35 draws under the system bars, so push content in by their size.
            setOnApplyWindowInsetsListener { v, insets ->
                @Suppress("DEPRECATION")
                v.setPadding(dp(20), dp(20) + insets.systemWindowInsetTop, dp(20), dp(28) + insets.systemWindowInsetBottom)
                insets
            }
        }

        val cards = ArrayList<View>()
        fun add(view: View, bottomMargin: Int = 14) {
            column.addView(view, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                this.bottomMargin = dp(bottomMargin)
            })
            cards.add(view)
        }

        add(buildHeader(), bottomMargin = 18)
        add(buildHeroCard())
        add(buildStatusCard())
        add(buildAppsCard())
        add(buildWidgetCard())
        add(buildBrakeCard())
        add(buildProCard())
        add(buildPrivacyCard())
        add(buildDeveloperCard(), bottomMargin = 0)

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            overScrollMode = View.OVER_SCROLL_NEVER
            addView(column)
        }
        val root = FrameLayout(this).apply {
            background = gradientRect(Palette.bgTop, Palette.bgBottom)
            addView(scroll)
        }

        // Cards float up one after another.
        cards.forEachIndexed { i, v ->
            v.alpha = 0f
            v.translationY = dp(28).toFloat()
            v.animate().alpha(1f).translationY(0f).setStartDelay(80L * i).setDuration(450)
                .setInterpolator(DecelerateInterpolator()).start()
        }
        return root
    }

    private fun buildHeader(): View = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        addView(label("AlphaMind", 30f, Palette.text, bold = true))
        addView(label("Know your scroll", 14f, Palette.textDim))
    }

    private fun buildHeroCard(): View {
        brain = BrainView(this)
        countText = label("0", 64f, Palette.text, bold = true).apply {
            gravity = Gravity.CENTER
            includeFontPadding = false
        }
        moodChip = label("", 14f, Palette.mint, bold = true).apply {
            gravity = Gravity.CENTER
            setPadding(dp(16), dp(6), dp(16), dp(6))
        }
        healthValue = label("100%", 14f, Palette.text, bold = true)
        healthBar = ProgressPill(this)
        goalText = label("", 13f, Palette.textDim)

        val healthRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            addView(label("Brain health", 13f, Palette.textDim), LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
            addView(healthValue)
        }
        val goalRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(goalText, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
            addView(label("Change", 13f, Palette.lavender, bold = true).apply {
                setPadding(dp(12), dp(6), dp(0), dp(6))
                setOnClickListener { showGoalPicker() }
            })
        }

        return card().apply {
            gravity = Gravity.CENTER_HORIZONTAL
            addView(brain, LinearLayout.LayoutParams(dp(200), dp(190)))
            addView(countText)
            addView(label("reels today", 15f, Palette.textDim).apply { gravity = Gravity.CENTER })
            addView(moodChip, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(12)
            })
            addView(healthRow, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(18)
            })
            addView(healthBar, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(10)).apply { topMargin = dp(8) })
            addView(goalRow, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(10)
            })
        }
    }

    private fun buildStatusCard(): View {
        statusDot = View(this)
        statusText = label("", 16f, Palette.text, bold = true)
        turnOnButton = pillButton("Turn on", filled = true).apply { setOnClickListener { Permissions.showDisclosure(this@MainActivity) } }

        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(statusDot, LinearLayout.LayoutParams(dp(12), dp(12)).apply { rightMargin = dp(12) })
            addView(statusText, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
            addView(turnOnButton)
        }
        return card().apply { addView(row) }
    }

    private fun buildAppsCard(): View {
        appsBox = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        val resetButton = pillButton("Reset today", filled = false).apply {
            setOnClickListener {
                store.resetToday()
                ReelWidgetProvider.refresh(this@MainActivity)
                render()
            }
        }
        return card().apply {
            addView(label("Where you scrolled", 16f, Palette.text, bold = true))
            addView(appsBox, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(10)
            })
            addView(resetButton, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(14)
            })
        }
    }

    private fun buildWidgetCard(): View = card().apply {
        addView(label("Home-screen widget", 16f, Palette.text, bold = true))
        addView(label("See today's reel count without opening the app.", 14f, Palette.textDim).apply { setPadding(0, dp(4), 0, 0) })
        addView(pillButton("Add to home screen", filled = true).apply { setOnClickListener { addWidget() } },
            LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(14) })
    }

    private fun buildBrakeCard(): View = card().apply {
        val unlocked = ProGate.unlocked(store)
        addView(label("Reel Brake", 16f, Palette.text, bold = true))
        addView(label(
            "When you reach today's target, I pause your reel with one calm breath. " +
                "Then it's your call: stop for now, or earn ${ReelBrake.EXTRA_REELS} more.",
            14f, Palette.textDim,
        ).apply { setPadding(0, dp(4), 0, 0) })
        if (unlocked) {
            addView(Switch(context).apply {
                text = "Pause me at my target"
                setTextColor(Palette.text)
                isChecked = store.reelBrakeEnabled
                setOnCheckedChangeListener { _, on -> store.reelBrakeEnabled = on }
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(12) })
            addView(pillButton("Preview the pause", filled = false).apply {
                setOnClickListener {
                    val service = ReelAccessibilityService.instance
                    if (service == null) {
                        Toast.makeText(this@MainActivity, "Turn on counting first, then preview.", Toast.LENGTH_LONG).show()
                    } else {
                        service.previewBrake()
                    }
                }
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(12) })
        } else {
            addView(label("Part of AlphaMind Pro.", 13f, Palette.amber, bold = true).apply { setPadding(0, dp(10), 0, 0) })
            addView(pillButton("See Pro plans", filled = true).apply {
                setOnClickListener {
                    startActivity(Intent(this@MainActivity, PaywallActivity::class.java).putExtra(PaywallActivity.EXTRA_SOURCE, "brake"))
                }
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(12) })
        }
    }

    private fun buildProCard(): View = card().apply {
        addView(label("AlphaMind Pro", 16f, Palette.text, bold = true))
        addView(label(
            if (store.isPro) "You're on Pro. Thank you!"
            else "Try Pro free for ${IndiaPricing.TRIAL_DAYS} days. The free app stays free, always.",
            14f, Palette.textDim,
        ).apply { setPadding(0, dp(4), 0, 0) })
        if (!store.isPro) {
            addView(pillButton("See Pro plans", filled = true).apply {
                setOnClickListener {
                    startActivity(Intent(this@MainActivity, PaywallActivity::class.java).putExtra(PaywallActivity.EXTRA_SOURCE, "main"))
                }
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(14) })
        }
    }

    private fun buildPrivacyCard(): View = card().apply {
        addView(label("🔒  Private by design", 16f, Palette.text, bold = true))
        addView(label(
            "Your counts, goal and answers stay on your phone. AlphaMind goes online only to take payments " +
                "and to count anonymous steps. No account and no ads inside the app.",
            14f, Palette.textDim,
        ).apply { setPadding(0, dp(4), 0, 0) })
        addView(pillButton("Replay the tutorial", filled = false).apply {
            setOnClickListener { startActivity(Intent(this@MainActivity, OnboardingActivity::class.java)) }
        }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(14) })
    }

    private fun buildDeveloperCard(): View {
        devLog = label("", 11f, Palette.textDim).apply { typeface = Typeface.MONOSPACE }
        val debugSwitch = Switch(this).apply {
            text = "Debug log"
            setTextColor(Palette.text)
            isChecked = store.debug
            setOnCheckedChangeListener { _, on -> store.debug = on; render() }
        }
        devBody = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            visibility = View.GONE
            addView(debugSwitch, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(10)
            })
            addView(pillButton("Clear log", filled = false).apply { setOnClickListener { store.clearLog(); render() } },
                LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(8) })
            addView(devLog, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(8)
            })
        }
        val header = label("Developer tools  ▾", 13f, Palette.textDim).apply {
            setOnClickListener { devBody.visibility = if (devBody.visibility == View.VISIBLE) View.GONE else View.VISIBLE }
        }
        return card().apply {
            addView(header)
            addView(devBody)
        }
    }

    private fun card() = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), dp(20), dp(20), dp(20))
        background = roundRect(Palette.card, dp(26).toFloat(), Palette.cardStroke, dp(1))
    }

    // --------------------------------------------------------------- actions

    private fun addWidget() {
        val manager = AppWidgetManager.getInstance(this)
        if (manager.isRequestPinAppWidgetSupported) {
            manager.requestPinAppWidget(ComponentName(this, ReelWidgetProvider::class.java), null, null)
        } else {
            Toast.makeText(this, "Long-press your home screen, tap Widgets, then pick AlphaMind.", Toast.LENGTH_LONG).show()
        }
    }

    private fun showGoalPicker() {
        val habit = store.reelsPerDayEstimate
        val suggestions = GoalAdvisor.suggestions(habit)
        val recommended = suggestions[suggestions.size / 2]
        val options = (intArrayOf(30, 50, 75, 100, 150, 200, 300, 500, 750).toList() + suggestions + store.dailyGoal)
            .distinct().sorted()
        showSheet(
            title = "Your daily goal",
            message = "Pick where you want to end up. I'll build a weekly plan from about " +
                "${habit.inIndianGrouping()} reels a day down to your goal.",
        ) { sheet, close ->
            val list = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
            options.forEach { goal ->
                list.addView(goalRow(goal, selected = goal == store.dailyGoal, recommended = goal == recommended) {
                    store.dailyGoal = goal
                    store.startPlan() // a new goal means a new weekly plan, starting today
                    store.track("goal_changed")
                    ReelWidgetProvider.refresh(this)
                    close()
                    render()
                }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                    bottomMargin = dp(8)
                })
            }
            val maxHeight = (resources.displayMetrics.heightPixels * 0.5f).toInt()
            sheet.addView(ScrollView(this).apply {
                overScrollMode = View.OVER_SCROLL_NEVER
                addView(list)
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, maxHeight).apply { topMargin = dp(14) })
        }
    }

    private fun goalRow(goal: Int, selected: Boolean, recommended: Boolean, onPick: () -> Unit): View =
        LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(16), dp(12), dp(16), dp(12))
            background = if (selected) roundRect(0x227CF5C8, dp(18).toFloat(), Palette.mint, dp(2))
            else roundRect(Palette.card, dp(18).toFloat(), Palette.cardStroke, dp(1))
            addView(LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                addView(label("${goal.inIndianGrouping()} reels a day" + if (recommended) "  ★" else "", 16f, Palette.text, bold = true))
                addView(label(
                    "About ${GoalAdvisor.durationText(GoalAdvisor.minutesFor(goal))}" + if (recommended) " · recommended" else "",
                    13f, Palette.textDim,
                ))
            }, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
            if (selected) {
                addView(label("✓", 15f, 0xFF1A1438.toInt(), bold = true).apply {
                    gravity = Gravity.CENTER
                    background = roundRect(Palette.mint, dp(13).toFloat())
                }, LinearLayout.LayoutParams(dp(26), dp(26)))
            }
            addPressEffect()
            setOnClickListener { onPick() }
        }

    // ---------------------------------------------------------------- render

    private fun render() {
        val on = Permissions.isServiceEnabled(this)
        statusDot.background = roundRect(if (on) Palette.mint else Palette.coral, dp(6).toFloat())
        statusText.text = if (on) "Counting is on" else "Counting is off"
        turnOnButton.visibility = if (on) View.GONE else View.VISIBLE

        val counts = store.todayCounts().entries.sortedByDescending { it.value }
        val total = counts.sumOf { it.value }
        val goal = store.currentTarget()
        if (total != shownTotal || goal != shownGoal) {
            if (total != shownTotal) {
                val from = shownTotal.coerceAtLeast(0)
                if (shownTotal >= 0 && total > shownTotal) brain.bump()
                ValueAnimator.ofInt(from, total).apply {
                    duration = 500
                    interpolator = DecelerateInterpolator()
                    addUpdateListener { countText.text = (it.animatedValue as Int).toString() }
                    start()
                }
            }
            shownTotal = total
            shownGoal = goal

            val mood = BrainMood.forCount(total, goal)
            brain.mood = mood
            moodChip.text = mood.caption
            moodChip.setTextColor(mood.accent)
            moodChip.background = roundRect((mood.accent and 0x00FFFFFF) or 0x33000000, dp(20).toFloat())
            val health = BrainMood.healthPercent(total, goal)
            healthValue.text = "$health%"
            healthBar.color = mood.accent
            healthBar.setProgress(health / 100f)
            goalText.text = if (goal == store.dailyGoal) "Daily goal: $goal reels"
            else "Today's target: $goal reels · final goal ${store.dailyGoal}"
        }

        val appsKey = counts.joinToString { "${it.key}=${it.value}" }
        if (appsKey != shownAppsKey) {
            shownAppsKey = appsKey
            renderApps(counts)
        }

        if (devBody.visibility == View.VISIBLE) devLog.text = store.readLog(60)
    }

    private fun renderApps(counts: List<Map.Entry<String, Int>>) {
        appsBox.removeAllViews()
        if (counts.isEmpty()) {
            appsBox.addView(label("No reels yet today. Your brain is happy!", 14f, Palette.textDim))
            return
        }
        for (entry in counts) {
            val row = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(0, dp(6), 0, dp(6))
                addView(View(context).apply { background = roundRect(Palette.lavender, dp(4).toFloat()) },
                    LinearLayout.LayoutParams(dp(8), dp(8)).apply { rightMargin = dp(12) })
                addView(label(appLabel(entry.key), 15f, Palette.text), LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                addView(label(entry.value.toString(), 15f, Palette.pink, bold = true))
            }
            appsBox.addView(row)
        }
    }

    private fun appLabel(packageName: String): String =
        DefaultRules.byPackage[packageName]?.label ?: try {
            packageManager.getApplicationLabel(packageManager.getApplicationInfo(packageName, 0)).toString()
        } catch (_: Exception) {
            packageName
        }
}
