package com.alphamind.app

import android.animation.ValueAnimator
import android.app.Activity
import android.content.Intent
import android.graphics.Typeface
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.animation.DecelerateInterpolator
import android.view.animation.OvershootInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale

/**
 * First-run guide: a short animated tour, a plain-words privacy promise, the hours question,
 * "your numbers" slides worked out from that answer, a goal, a weekly step-down plan, the soft paywall,
 * and the one permission the app needs. Answers stay on the phone.
 */
class OnboardingActivity : Activity() {

    private class Page(val view: View, val onShown: () -> Unit = {})

    private lateinit var store: CountStore
    private lateinit var stage: FrameLayout
    private val dots = ArrayList<View>()
    private val ui = Handler(Looper.getMainLooper())
    private var index = 0
    private var pulse: ValueAnimator? = null
    private var loop: Runnable? = null

    private val pages: List<() -> Page> by lazy {
        listOf(
            ::welcomePage, ::howPage, ::privacyPage, ::hoursPage, ::reasonPage,
            ::jumpPage, ::daysPage, ::winBackPage, ::goalPage, ::planPage, ::permissionPage,
        )
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        store = CountStore(this)
        stage = FrameLayout(this)

        val dotsRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
        }
        repeat(pages.size) {
            val dot = View(this)
            dots.add(dot)
            dotsRow.addView(dot, lp(dp(7), dp(7)).apply {
                marginStart = dp(4)
                marginEnd = dp(4)
            })
        }

        val column = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(dotsRow, lp(MATCH, WRAP).apply { topMargin = dp(18) })
            addView(stage, lp(MATCH, 0, 1f))
            // Targeting API 35 draws under the system bars, so keep content inside them.
            setOnApplyWindowInsetsListener { v, insets ->
                @Suppress("DEPRECATION")
                v.setPadding(0, insets.systemWindowInsetTop, 0, insets.systemWindowInsetBottom)
                insets
            }
        }
        setContentView(FrameLayout(this).apply {
            background = gradientRect(Palette.bgTop, Palette.bgBottom)
            addView(column)
        })
        show(0, forward = true)
    }

    override fun onResume() {
        super.onResume()
        // Back from Accessibility settings with counting switched on: the tour is done.
        if (index == pages.lastIndex && Permissions.isServiceEnabled(this)) finishTour()
    }

    @Deprecated("Back steps through the tour instead of leaving it.")
    override fun onBackPressed() {
        if (index > 0) show(index - 1, forward = false) else super.onBackPressed()
    }

    override fun onDestroy() {
        stopMotion()
        super.onDestroy()
    }

    // ------------------------------------------------------------ navigation

    private fun next() = show(index + 1, forward = true)

    private fun stopMotion() {
        pulse?.cancel()
        pulse = null
        loop?.let { ui.removeCallbacks(it) }
        loop = null
    }

    private fun show(to: Int, forward: Boolean) {
        stopMotion()
        val old = if (stage.childCount > 0) stage.getChildAt(stage.childCount - 1) else null
        index = to
        updateDots()
        store.track("onboarding_page", "index" to to.toString())

        val page = pages[to]()
        stage.addView(page.view, FrameLayout.LayoutParams(MATCH, MATCH))
        val shift = dp(60).toFloat() * if (forward) 1 else -1
        page.view.alpha = 0f
        page.view.translationX = shift
        page.view.animate().alpha(1f).translationX(0f).setDuration(320).setInterpolator(DecelerateInterpolator()).start()
        old?.animate()?.alpha(0f)?.translationX(-shift)?.setDuration(220)?.withEndAction { stage.removeView(old) }?.start()
        page.onShown()
    }

    private fun updateDots() {
        dots.forEachIndexed { i, dot ->
            val active = i == index
            dot.background = roundRect(if (active) Palette.mint else 0x55FFFFFF, dp(4).toFloat())
            dot.animate().scaleX(if (active) 2.6f else 1f).setDuration(250).start()
        }
    }

    private fun finishTour() {
        store.onboarded = true
        store.track("onboarding_done", "counting_on" to Permissions.isServiceEnabled(this).toString())
        finish()
    }

    private fun hours(): Float = store.hoursPerDay.takeIf { it > 0f } ?: UsageMath.DEFAULT_HOURS

    // ----------------------------------------------------------------- pages

    private fun welcomePage(): Page {
        val brain = BrainView(this).apply { mood = BrainMood.FRESH }
        val page = scaffold(
            hero = brain, heroDp = 240,
            title = "Hi, I'm Alpha!",
            subtitle = "I count the reels you scroll, so your brain stays happy.",
            primary = "Show me how", onPrimary = { next() },
            secondary = "Skip the tour", onSecondary = { show(3, forward = true) },
        )
        return Page(page.view) {
            page.onShown()
            brain.postDelayed({ brain.bump() }, 500)
        }
    }

    private fun howPage(): Page {
        val steps = listOf(
            Triple("👆", "Turn on counting", "Allow Accessibility once. That's how I notice a swipe."),
            Triple("🎈", "Scroll like normal", "A little bubble floats over your apps and counts every reel. Drag it anywhere."),
            Triple("🧠", "Watch your brain", "The more you scroll, the sleepier I get. Stay under your goal to keep me happy."),
            Triple("📱", "Add the widget", "Put today's count on your home screen and check it at a glance."),
        )
        val rows = steps.mapIndexed { i, (emoji, title, text) -> stepRow(emoji, "${i + 1}. $title", text) }
        val body = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            rows.forEach { row ->
                row.alpha = 0f
                row.scaleX = 0.8f
                row.scaleY = 0.8f
                addView(row, lp(MATCH, WRAP).apply { bottomMargin = dp(10) })
            }
        }
        val page = scaffold(
            hero = null,
            title = "How to get the most out of me",
            subtitle = "Four easy steps.",
            body = body,
            primary = "Next", onPrimary = { next() },
        )
        return Page(page.view) {
            page.onShown()
            rows.forEachIndexed { i, row ->
                row.animate().alpha(1f).scaleX(1f).scaleY(1f).setStartDelay(350L + 450L * i).setDuration(420)
                    .setInterpolator(OvershootInterpolator(1.6f)).start()
            }
        }
    }

    private fun privacyPage(): Page {
        val lock = TextView(this).apply {
            text = "🔒"
            textSize = 72f
            gravity = Gravity.CENTER
        }
        val promises = listOf(
            "Your reel counts, goal and answers stay on this phone. They are never uploaded.",
            "No account, no sign-up, no ads inside the app.",
            "AlphaMind goes online only to take payments and to count anonymous steps, like \"finished the tour\". Never your reels or your answers.",
            "I see which app is open and how far you scroll. Never your messages, photos or text.",
            "Uninstall AlphaMind and everything on your phone is gone.",
        )
        val rows = promises.map { checkRow(it) }
        val body = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            rows.forEach { row ->
                row.alpha = 0f
                addView(row, lp(MATCH, WRAP).apply { bottomMargin = dp(10) })
            }
        }
        val page = scaffold(
            hero = lock, heroDp = 110,
            title = "Your data stays on your phone",
            subtitle = "Here is exactly what I do and don't do.",
            body = body,
            primary = "I like that", onPrimary = { next() },
        )
        return Page(page.view) {
            page.onShown()
            pulse = ValueAnimator.ofFloat(1f, 1.14f).apply {
                duration = 900
                repeatCount = ValueAnimator.INFINITE
                repeatMode = ValueAnimator.REVERSE
                addUpdateListener {
                    val s = it.animatedValue as Float
                    lock.scaleX = s
                    lock.scaleY = s
                }
                start()
            }
            rows.forEachIndexed { i, row ->
                row.translationX = dp(24).toFloat()
                row.animate().alpha(1f).translationX(0f).setStartDelay(400L + 350L * i).setDuration(380)
                    .setInterpolator(DecelerateInterpolator()).start()
            }
        }
    }

    /** The hours question. Its answer feeds every number on the next screens. */
    private fun hoursPage(): Page {
        var hours = hours()
        val brain = BrainView(this)
        val value = label("", 64f, Palette.text, bold = true).apply {
            gravity = Gravity.CENTER
            includeFontPadding = false
        }
        fun refresh(animate: Boolean) {
            value.text = UsageMath.formatHours(hours)
            brain.mood = when {
                hours < 2f -> BrainMood.FRESH
                hours < 4f -> BrainMood.TIRED
                hours < 6f -> BrainMood.CRACKING
                else -> BrainMood.FRIED
            }
            if (animate) {
                brain.bump()
                value.scaleX = 1.25f
                value.scaleY = 1.25f
                value.animate().scaleX(1f).scaleY(1f).setDuration(300).setInterpolator(OvershootInterpolator(3f)).start()
            }
        }
        refresh(animate = false)

        val minus = stepButton("−") {
            hours = (hours - UsageMath.HOURS_STEP).coerceAtLeast(UsageMath.MIN_HOURS)
            refresh(animate = true)
        }
        val plus = stepButton("+") {
            hours = (hours + UsageMath.HOURS_STEP).coerceAtMost(UsageMath.MAX_HOURS)
            refresh(animate = true)
        }
        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(minus, lp(dp(60), dp(60)))
            addView(LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER_HORIZONTAL
                addView(value)
                addView(label("hours a day", 16f, Palette.textDim).apply { gravity = Gravity.CENTER })
            }, lp(0, WRAP, 1f))
            addView(plus, lp(dp(60), dp(60)))
        }
        return scaffold(
            hero = brain, heroDp = 150,
            title = "How many hours a day do you spend on reels and shorts?",
            subtitle = "Not sure? Check Digital Wellbeing in your phone's settings. A rough guess is fine.",
            body = row,
            primary = "Continue", onPrimary = {
                store.hoursPerDay = hours
                store.track("hours_answered", "bucket" to hoursBucket(hours))
                next()
            },
        )
    }

    private fun reasonPage(): Page {
        val body = choices(GoalAdvisor.reasonOptions.map { it to null }) { picked ->
            store.reasonAnswer = picked
            store.track("reason_answered", "reason" to picked)
            next()
        }
        return scaffold(
            hero = BrainView(this).apply { mood = BrainMood.FRESH }, heroDp = 130,
            title = "Why do you want to scroll less?",
            subtitle = "No wrong answer. It helps me cheer for the right thing.",
            body = body,
            secondary = "Skip", onSecondary = { next() },
        )
    }

    // ---- "your numbers" slides: all worked out from the hours the user typed in ----

    private fun jumpPage(): Page {
        val brain = BrainView(this).apply { mood = BrainMood.TIRED }
        val seconds = UsageMath.SECONDS_PER_REEL
        val page = scaffold(
            hero = brain, heroDp = 190,
            title = highlight("Your brain jumps every $seconds seconds", "$seconds seconds", Palette.coral),
            subtitle = "That's about how often people move on to a new reel or video. Every swipe is a fresh hit of something new.",
            primary = "Continue", onPrimary = { next() },
        )
        return Page(page.view) {
            page.onShown()
            val tick = object : Runnable {
                override fun run() {
                    brain.bump()
                    ui.postDelayed(this, 1400)
                }
            }
            loop = tick
            ui.postDelayed(tick, 700)
        }
    }

    private fun daysPage(): Page {
        val h = hours()
        val days = UsageMath.daysPerYear(h)
        val number = label("0", 88f, Palette.coral, bold = true).apply {
            gravity = Gravity.CENTER
            includeFontPadding = false
        }
        val brain = BrainView(this).apply {
            mood = when {
                days >= 60 -> BrainMood.FRIED
                days >= 30 -> BrainMood.CRACKING
                else -> BrainMood.TIRED
            }
        }
        val body = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            addView(brain, lp(dp(120), dp(110)))
        }
        val page = scaffold(
            hero = number, heroDp = 200,
            title = "days a year inside reels",
            subtitle = "From your answer: ${UsageMath.formatHours(h)} hours a day, every day. " +
                "That's ${UsageMath.hoursPerYear(h).inIndianGrouping()} hours, or about " +
                "${UsageMath.reelsPerYear(h).inIndianGrouping()} reels, in one year.",
            body = body,
            primary = "Continue", onPrimary = { next() },
        )
        return Page(page.view) {
            page.onShown()
            store.track("numbers_viewed", "bucket" to hoursBucket(h))
            pulse = ValueAnimator.ofInt(0, days).apply {
                duration = 1300
                startDelay = 350
                interpolator = DecelerateInterpolator()
                addUpdateListener { number.text = (it.animatedValue as Int).toString() }
                start()
            }
        }
    }

    private fun winBackPage(): Page {
        val back = UsageMath.winBackDays(hours())
        val brain = BrainView(this).apply { mood = BrainMood.FRESH }
        val page = scaffold(
            hero = brain, heroDp = 190,
            title = highlight("Halve it and win back $back days a year", "$back days", Palette.mint),
            subtitle = "That's time for sleep, friends, hobbies, or anything you like. Let's make a plan.",
            primary = "Make my plan", onPrimary = { next() },
        )
        return Page(page.view) {
            page.onShown()
            brain.postDelayed({ brain.bump() }, 600)
        }
    }

    private fun goalPage(): Page {
        val goals = GoalAdvisor.suggestions(store.reelsPerDayEstimate)
        val recommended = goals[goals.size / 2]
        val body = choices(goals.map { goal ->
            val time = GoalAdvisor.durationText(GoalAdvisor.minutesFor(goal))
            val tag = if (goal == recommended) "  ★ recommended" else ""
            "${goal.inIndianGrouping()} reels a day$tag" to "About $time"
        }) { picked ->
            store.dailyGoal = picked.substringBefore(" reels").replace(",", "").toInt()
            store.track("goal_picked", "share_of_habit" to goalShare(store.dailyGoal, store.reelsPerDayEstimate))
            next()
        }
        return scaffold(
            hero = BrainView(this).apply { mood = BrainMood.FRESH }, heroDp = 130,
            title = "Pick your daily goal",
            subtitle = "Small goals stick. I'll build the steps to get there. You can change it any time.",
            body = body,
            secondary = "Skip for now", onSecondary = { next() },
        )
    }

    private fun goalShare(goal: Int, habit: Int): String = "${(goal * 100.0 / habit.coerceAtLeast(1)).toInt() / 10 * 10}pct"

    // ---- the plan: a weekly step-down with a finish date ----

    private fun planPage(): Page {
        store.startPlan()
        val today = LocalDate.now()
        val plan = PlanBuilder.build(store.reelsPerDayEstimate, store.dailyGoal, today)
        val dateFormat = DateTimeFormatter.ofPattern("d MMM", Locale.ENGLISH)
        val bars = ArrayList<Pair<ProgressPill, Float>>()

        fun planRow(name: String, date: LocalDate, reels: Int, color: Int): View {
            val bar = ProgressPill(this).apply { this.color = color }
            bars.add(bar to reels / plan.startPerDay.toFloat())
            return LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                addView(LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    addView(label(name, 14f, Palette.text, bold = true))
                    addView(label(date.format(dateFormat), 11f, Palette.textDim))
                }, lp(dp(66), WRAP))
                addView(bar, lp(0, dp(12), 1f).apply {
                    marginStart = dp(8)
                    marginEnd = dp(10)
                })
                addView(label("${reels.inIndianGrouping()} a day", 13f, Palette.text, bold = true).apply {
                    gravity = Gravity.END
                }, lp(dp(84), WRAP))
            }
        }

        val rows = ArrayList<View>()
        rows += planRow("Now", today, plan.startPerDay, Palette.coral)
        plan.weeks.forEach { w ->
            rows += planRow("Week ${w.number}", w.startsOn, w.reelsPerDay, if (w.number == plan.weeks.size) Palette.mint else Palette.lavender)
        }
        val finish = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(14), dp(18), dp(14))
            background = roundRect(0x227CF5C8, dp(20).toFloat(), Palette.mint, dp(1))
            addView(label("🏁  Goal reached by ${plan.finishDate.format(dateFormat)}", 16f, Palette.text, bold = true))
            addView(label(
                "${plan.goal.inIndianGrouping()} reels a day is about ${GoalAdvisor.durationText(GoalAdvisor.minutesFor(plan.goal))}, " +
                    "down from ${UsageMath.formatHours(hours())} hours a day.",
                13f, Palette.textDim,
            ).apply { setPadding(0, dp(4), 0, 0) })
        }
        val body = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            rows.forEach { row ->
                row.alpha = 0f
                addView(row, lp(MATCH, WRAP).apply { bottomMargin = dp(12) })
            }
            finish.alpha = 0f
            addView(finish, lp(MATCH, WRAP).apply { topMargin = dp(4) })
        }
        val page = scaffold(
            hero = BrainView(this).apply { mood = BrainMood.FRESH }, heroDp = 110,
            title = "Your plan",
            subtitle = "From about ${plan.startPerDay.inIndianGrouping()} reels a day to ${plan.goal.inIndianGrouping()}, one small step each week.",
            body = body,
            primary = "Continue", onPrimary = {
                // The paywall opens on top. When it closes, the user lands on the last step.
                startActivity(Intent(this, PaywallActivity::class.java).putExtra(PaywallActivity.EXTRA_SOURCE, "onboarding"))
                next()
            },
            secondary = "Change my goal", onSecondary = { show(8, forward = false) },
        )
        return Page(page.view) {
            page.onShown()
            store.track("plan_viewed", "weeks" to plan.weeks.size.toString())
            rows.forEachIndexed { i, row ->
                row.animate().alpha(1f).setStartDelay(300L + 220L * i).setDuration(300).start()
                ui.postDelayed({ bars[i].first.setProgress(bars[i].second) }, 450L + 220L * i)
            }
            finish.animate().alpha(1f).setStartDelay(500L + 220L * rows.size).setDuration(400).start()
        }
    }

    private fun permissionPage(): Page {
        val brain = BrainView(this).apply { mood = BrainMood.FRESH }
        val reason = GoalAdvisor.reasonLine(store.reasonAnswer)
        val page = scaffold(
            hero = brain, heroDp = 190,
            title = "One last step",
            subtitle = "$reason Let's turn on counting.",
            body = card().apply {
                addView(label("1. Tap the button below", 15f, Palette.text))
                addView(label("2. Find “AlphaMind reel counter”", 15f, Palette.text).apply { setPadding(0, dp(8), 0, 0) })
                addView(label("3. Switch it on", 15f, Palette.text).apply { setPadding(0, dp(8), 0, 0) })
            },
            primary = "Turn on counting", onPrimary = { Permissions.showDisclosure(this) },
            secondary = "I'll do it later", onSecondary = { finishTour() },
        )
        return Page(page.view) {
            page.onShown()
            brain.postDelayed({ brain.bump() }, 600)
        }
    }

    // --------------------------------------------------------------- helpers

    private val MATCH = ViewGroup.LayoutParams.MATCH_PARENT
    private val WRAP = ViewGroup.LayoutParams.WRAP_CONTENT

    private fun lp(w: Int, h: Int, weight: Float = 0f) = LinearLayout.LayoutParams(w, h, weight)

    /** Standard page: hero, title, subtitle, body, buttons. Everything floats up one after another. */
    private fun scaffold(
        hero: View?,
        heroDp: Int = 0,
        title: CharSequence,
        subtitle: String,
        body: View? = null,
        primary: String? = null,
        onPrimary: () -> Unit = {},
        secondary: String? = null,
        onSecondary: () -> Unit = {},
    ): Page {
        val content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(dp(24), dp(12), dp(24), dp(8))
        }
        hero?.let { content.addView(it, lp(dp(heroDp), (dp(heroDp) * 0.92f).toInt())) }
        content.addView(label("", 26f, Palette.text, bold = true).apply {
            text = title
            gravity = Gravity.CENTER
        }, lp(MATCH, WRAP).apply { topMargin = dp(8) })
        content.addView(label(subtitle, 15f, Palette.textDim).apply { gravity = Gravity.CENTER }, lp(MATCH, WRAP).apply { topMargin = dp(8) })
        body?.let { content.addView(it, lp(MATCH, WRAP).apply { topMargin = dp(20) }) }

        val buttons = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(dp(24), dp(8), dp(24), dp(20))
        }
        primary?.let {
            buttons.addView(pillButton(it, filled = true).apply { setOnClickListener { onPrimary() } }, lp(MATCH, WRAP))
        }
        secondary?.let {
            buttons.addView(label(it, 14f, Palette.textDim).apply {
                gravity = Gravity.CENTER
                setPadding(dp(16), dp(14), dp(16), dp(6))
                setOnClickListener { onSecondary() }
            })
        }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(ScrollView(context).apply {
                isFillViewport = true
                overScrollMode = View.OVER_SCROLL_NEVER
                addView(content)
            }, lp(MATCH, 0, 1f))
            addView(buttons)
        }

        val floaters = (0 until content.childCount).map { content.getChildAt(it) } + (0 until buttons.childCount).map { buttons.getChildAt(it) }
        floaters.forEach {
            it.alpha = 0f
            it.translationY = dp(22).toFloat()
        }
        return Page(root) {
            floaters.forEachIndexed { i, v ->
                v.animate().alpha(1f).translationY(0f).setStartDelay(90L * i).setDuration(420)
                    .setInterpolator(DecelerateInterpolator()).start()
            }
        }
    }

    private fun card() = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), dp(18), dp(20), dp(18))
        background = roundRect(Palette.card, dp(22).toFloat(), Palette.cardStroke, dp(1))
    }

    private fun stepButton(symbol: String, onClick: () -> Unit) = TextView(this).apply {
        text = symbol
        textSize = 30f
        typeface = Typeface.DEFAULT_BOLD
        gravity = Gravity.CENTER
        setTextColor(Palette.text)
        background = roundRect(Palette.card, dp(30).toFloat(), Palette.lavender, dp(1))
        addPressEffect()
        setOnClickListener { onClick() }
    }

    private fun stepRow(emoji: String, title: String, text: String) = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        setPadding(dp(16), dp(14), dp(16), dp(14))
        background = roundRect(Palette.card, dp(22).toFloat(), Palette.cardStroke, dp(1))
        addView(TextView(context).apply {
            this.text = emoji
            textSize = 24f
            gravity = Gravity.CENTER
            background = roundRect(0x33B9A7FF, dp(24).toFloat())
        }, lp(dp(48), dp(48)).apply { marginEnd = dp(14) })
        addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            addView(label(title, 16f, Palette.text, bold = true))
            addView(label(text, 13f, Palette.textDim).apply { setPadding(0, dp(2), 0, 0) })
        }, lp(0, WRAP, 1f))
    }

    private fun checkRow(text: String) = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        setPadding(dp(14), dp(12), dp(14), dp(12))
        background = roundRect(Palette.card, dp(18).toFloat(), Palette.cardStroke, dp(1))
        addView(TextView(context).apply {
            this.text = "✓"
            textSize = 15f
            typeface = Typeface.DEFAULT_BOLD
            gravity = Gravity.CENTER
            setTextColor(0xFF1A1438.toInt())
            background = roundRect(Palette.mint, dp(13).toFloat())
        }, lp(dp(26), dp(26)).apply { marginEnd = dp(12) })
        addView(label(text, 14f, Palette.text), lp(0, WRAP, 1f))
    }

    /** A stack of big tappable answers. The tapped one turns mint and pops, then the tour moves on. */
    private fun choices(options: List<Pair<String, String?>>, onPick: (String) -> Unit): View {
        val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        var picked = false
        options.forEach { (text, hint) ->
            val button = TextView(this).apply {
                this.text = if (hint != null) "$text\n$hint" else text
                textSize = 16f
                typeface = Typeface.DEFAULT_BOLD
                setTextColor(Palette.text)
                setPadding(dp(20), dp(15), dp(20), dp(15))
                background = roundRect(Palette.card, dp(20).toFloat(), Palette.cardStroke, dp(1))
                addPressEffect()
            }
            button.setOnClickListener {
                if (picked) return@setOnClickListener
                picked = true
                button.background = roundRect(Palette.mint, dp(20).toFloat())
                button.setTextColor(0xFF1A1438.toInt())
                button.animate().scaleX(1.04f).scaleY(1.04f).setDuration(120)
                    .withEndAction { button.animate().scaleX(1f).scaleY(1f).setDuration(160).start() }.start()
                button.postDelayed({ onPick(text) }, 380)
            }
            box.addView(button, lp(MATCH, WRAP).apply { bottomMargin = dp(10) })
        }
        return box
    }
}
