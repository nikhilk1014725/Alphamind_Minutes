package com.alphamind.app

import android.app.Activity
import android.graphics.Color
import android.graphics.Typeface
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.animation.DecelerateInterpolator
import android.view.animation.OvershootInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

/**
 * The soft paywall. The free app stays fully usable: the close button and "Maybe later" always work.
 * Yearly is selected first, and every price on screen comes from [IndiaPricing]. No fake deadlines,
 * no struck-out "original" price, and the fine print says plainly what is charged and when.
 */
class PaywallActivity : Activity() {

    companion object {
        const val EXTRA_SOURCE = "source"
    }

    private class PlanCard(val card: LinearLayout, val radio: View)

    private lateinit var store: CountStore
    private lateinit var cta: TextView
    private lateinit var finePrint: TextView
    private val planCards = LinkedHashMap<PlanKind, PlanCard>()
    private var selected = PlanKind.YEARLY

    private val MATCH = ViewGroup.LayoutParams.MATCH_PARENT
    private val WRAP = ViewGroup.LayoutParams.WRAP_CONTENT

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        store = CountStore(this)
        setContentView(buildLayout())
        select(PlanKind.YEARLY, animate = false)
        store.track("paywall_viewed", "source" to (intent.getStringExtra(EXTRA_SOURCE) ?: "app"))
    }

    private fun lp(w: Int, h: Int, weight: Float = 0f) = LinearLayout.LayoutParams(w, h, weight)

    // ---------------------------------------------------------------- layout

    private fun buildLayout(): View {
        val column = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(4), dp(20), dp(16))
        }
        val blocks = ArrayList<View>()
        fun add(view: View, top: Int = 0) {
            column.addView(view, lp(MATCH, WRAP).apply { topMargin = dp(top) })
            blocks.add(view)
        }

        add(topBar())
        add(LinearLayout(this).apply {
            gravity = Gravity.CENTER
            addView(BrainView(context).apply { mood = BrainMood.FRESH }, lp(dp(76), dp(70)))
        })
        add(label("Go further with AlphaMind Pro", 24f, Palette.text, bold = true).apply { gravity = Gravity.CENTER }, top = 4)
        add(
            label(
                "Try Pro free for ${IndiaPricing.TRIAL_DAYS} days. The free app stays free, always.",
                15f, Palette.textDim,
            ).apply { gravity = Gravity.CENTER },
            top = 8,
        )
        listOf(PlanKind.YEARLY, PlanKind.MONTHLY, PlanKind.LIFETIME).forEachIndexed { i, kind ->
            add(planCard(kind), top = if (i == 0) 18 else 10)
        }
        add(compareCard(), top = 16)

        blocks.forEachIndexed { i, v ->
            v.alpha = 0f
            v.translationY = dp(22).toFloat()
            v.animate().alpha(1f).translationY(0f).setStartDelay(70L * i).setDuration(420)
                .setInterpolator(DecelerateInterpolator()).start()
        }

        // The buy button, the plain-words price line and the way out stay pinned, so the user never has to hunt for them.
        cta = pillButton("", filled = true).apply {
            textSize = 16f
            setPadding(dp(20), dp(15), dp(20), dp(15))
            setOnClickListener { onCtaTapped() }
        }
        finePrint = label("", 12f, Palette.textDim).apply { gravity = Gravity.CENTER }
        val bottom = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(12), dp(20), dp(8))
            background = roundRect(0xF01E1744.toInt(), 0f)
            addView(cta, lp(MATCH, WRAP))
            addView(finePrint, lp(MATCH, WRAP).apply { topMargin = dp(8) })
            addView(label("Maybe later, keep the free app", 15f, Palette.lavender, bold = true).apply {
                gravity = Gravity.CENTER
                setPadding(dp(16), dp(10), dp(16), dp(6))
                setOnClickListener { dismiss() }
            }, lp(MATCH, WRAP))
        }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            // Targeting API 35 draws under the system bars, so keep content inside them.
            setOnApplyWindowInsetsListener { v, insets ->
                @Suppress("DEPRECATION")
                v.setPadding(0, insets.systemWindowInsetTop, 0, insets.systemWindowInsetBottom)
                insets
            }
            addView(ScrollView(context).apply {
                overScrollMode = View.OVER_SCROLL_NEVER
                addView(column)
            }, lp(MATCH, 0, 1f))
            addView(bottom, lp(MATCH, WRAP))
        }
        return FrameLayout(this).apply {
            background = gradientRect(Palette.bgTop, Palette.bgBottom)
            addView(root)
        }
    }

    private fun topBar() = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        addView(label("✕", 22f, Palette.textDim).apply {
            setPadding(dp(8), dp(8), dp(16), dp(8))
            contentDescription = "Close"
            setOnClickListener { dismiss() }
        })
        addView(View(context), lp(0, 1, 1f))
        addView(label("Restore purchases", 13f, Palette.textDim).apply {
            setPadding(dp(16), dp(8), dp(8), dp(8))
            setOnClickListener { restore() }
        })
    }

    private fun compareCard(): View {
        fun feature(text: String, soon: Boolean) = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(0, dp(5), 0, dp(5))
            addView(label("✓", 14f, Palette.mint, bold = true), lp(dp(22), WRAP))
            addView(label(text, 14f, Palette.text), lp(0, WRAP, 1f))
            if (soon) {
                addView(label("soon", 11f, 0xFF1A1438.toInt(), bold = true).apply {
                    setPadding(dp(8), dp(2), dp(8), dp(2))
                    background = roundRect(Palette.amber, dp(10).toFloat())
                })
            }
        }
        return LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(16), dp(18), dp(16))
            background = roundRect(Palette.card, dp(22).toFloat(), Palette.cardStroke, dp(1))
            addView(label("Free, always", 15f, Palette.text, bold = true))
            addView(feature("Reel counter in every app", false))
            addView(feature("Floating badge and home-screen widget", false))
            addView(feature("Mood brain, daily goal and your weekly plan", false))
            addView(feature("Everything private on your phone", false))
            addView(label("Pro", 15f, Palette.pink, bold = true).apply { setPadding(0, dp(14), 0, 0) })
            addView(feature("Reel Brake: a calm pause when you reach your goal", false))
            addView(feature("Strict lock until midnight", true))
            addView(feature("Bedtime mode", true))
            addView(feature("Weekly report and history", true))
            addView(label(
                "The features marked soon arrive over the next few weeks. Your trial or subscription includes them all.",
                12f, Palette.textDim,
            ).apply { setPadding(0, dp(8), 0, 0) })
        }
    }

    private fun planCard(kind: PlanKind): View {
        val title: String
        val sub: String
        val unit: String
        val badge: String?
        when (kind) {
            PlanKind.YEARLY -> {
                title = "Yearly"
                sub = "${IndiaPricing.rupees(IndiaPricing.yearlyPerMonth())} a month · ${IndiaPricing.TRIAL_DAYS} days free"
                unit = "a year"
                badge = "BEST VALUE · SAVE ${IndiaPricing.yearlySavingsPercent()}%"
            }
            PlanKind.MONTHLY -> {
                title = "Monthly"
                sub = "${IndiaPricing.TRIAL_DAYS} days free"
                unit = "a month"
                badge = null
            }
            PlanKind.LIFETIME -> {
                title = "Lifetime"
                sub = "Pay once. Same as ${IndiaPricing.lifetimeInYears()} years of yearly."
                unit = "once"
                badge = "PAY ONCE"
            }
        }
        val radio = View(this)
        val left = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            badge?.let {
                addView(label(it, 10f, 0xFF1A1438.toInt(), bold = true).apply {
                    setPadding(dp(8), dp(2), dp(8), dp(2))
                    background = roundRect(Palette.amber, dp(10).toFloat())
                }, lp(WRAP, WRAP).apply { bottomMargin = dp(4) })
            }
            addView(label(title, 17f, Palette.text, bold = true))
            addView(label(sub, 13f, Palette.textDim))
        }
        val right = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.END
            addView(label(IndiaPricing.rupees(IndiaPricing.price(kind)), 22f, Palette.text, bold = true))
            addView(label(unit, 12f, Palette.textDim))
        }
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(16), dp(14), dp(16), dp(14))
            addView(radio, lp(dp(22), dp(22)).apply { marginEnd = dp(14) })
            addView(left, lp(0, WRAP, 1f))
            addView(right)
            addPressEffect()
            setOnClickListener { select(kind, animate = true) }
        }
        planCards[kind] = PlanCard(card, radio)
        return card
    }

    // --------------------------------------------------------------- actions

    private fun select(kind: PlanKind, animate: Boolean) {
        selected = kind
        planCards.forEach { (k, views) ->
            val on = k == kind
            views.card.background = if (on) roundRect(0x227CF5C8, dp(20).toFloat(), Palette.mint, dp(2))
            else roundRect(Palette.card, dp(20).toFloat(), Palette.cardStroke, dp(1))
            views.radio.background = if (on) roundRect(Palette.mint, dp(11).toFloat(), Palette.mint, dp(1))
            else roundRect(Color.TRANSPARENT, dp(11).toFloat(), Palette.lavender, dp(2))
        }
        val price = IndiaPricing.rupees(IndiaPricing.price(kind))
        cta.text = if (IndiaPricing.hasTrial(kind)) "Start ${IndiaPricing.TRIAL_DAYS}-day free trial" else "Get lifetime for $price"
        finePrint.text = when (kind) {
            PlanKind.YEARLY -> "Free for ${IndiaPricing.TRIAL_DAYS} days, then $price a year. Cancel any time in Google Play before the trial ends and you pay nothing."
            PlanKind.MONTHLY -> "Free for ${IndiaPricing.TRIAL_DAYS} days, then $price a month. Cancel any time in Google Play before the trial ends and you pay nothing."
            PlanKind.LIFETIME -> "One payment of $price. No subscription and no renewal."
        }
        if (animate) {
            store.track("paywall_plan_selected", "plan" to kind.name.lowercase())
            planCards[kind]?.card?.let { card ->
                card.scaleX = 1.03f
                card.scaleY = 1.03f
                card.animate().scaleX(1f).scaleY(1f).setDuration(260).setInterpolator(OvershootInterpolator(3f)).start()
            }
        }
    }

    private fun onCtaTapped() {
        store.track("paywall_cta", "plan" to selected.name.lowercase())
        Billing.gateway.purchase(this, selected) { result ->
            if (result.purchased) finish() else showMessage(messageTitle(), result.message)
        }
    }

    private fun messageTitle() = if (Billing.gateway === PlaceholderBilling) "Test build" else "AlphaMind Pro"

    private fun restore() {
        store.track("paywall_restore")
        Billing.gateway.restore(this) { result ->
            if (result.purchased) finish() else showMessage("Restore purchases", result.message)
        }
    }

    private fun dismiss() {
        store.track("paywall_dismissed", "plan" to selected.name.lowercase())
        finish()
    }

    private fun showMessage(title: String, message: String) {
        showSheet(title = title, message = message) { sheet, close ->
            sheet.addView(sheetButton("OK", filled = true) { close() },
                lp(MATCH, WRAP).apply { topMargin = dp(20) })
        }
    }
}
