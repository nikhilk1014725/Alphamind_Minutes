package com.alphamind.app

import android.accessibilityservice.AccessibilityService
import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.animation.ValueAnimator
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.view.animation.AccelerateDecelerateInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView

/**
 * The Reel Brake screen: a calm full-screen pause drawn over the reels app.
 * A breathing circle guides one slow breath. "I'm done for now" is always available;
 * "more reels" unlocks after [ReelBrake.PAUSE_SECONDS] seconds, so continuing is a choice and not a reflex.
 */
class BrakeOverlay(private val service: AccessibilityService) {

    private val windowManager = service.getSystemService(WindowManager::class.java)
    private val handler = Handler(Looper.getMainLooper())

    private var root: FrameLayout? = null
    private var breathing: ValueAnimator? = null
    private var countdown: Runnable? = null

    /** The app the brake was shown over, or null for a preview. The brake closes if the user leaves that app. */
    var shownFor: String? = null
        private set

    val isShowing: Boolean get() = root != null

    fun show(packageName: String?, total: Int, target: Int, onDone: () -> Unit, onMore: () -> Unit) {
        if (root != null) return
        shownFor = packageName

        val brain = BrainView(service, animated = true).apply { mood = BrainMood.TIRED }
        val title = text("Time for a breath", 28f, Palette.text, bold = true)
        val subtitle = text(
            "You've seen ${total.inIndianGrouping()} reels today. Your limit is ${target.inIndianGrouping()}.",
            16f, Palette.textDim,
        )

        // One circle that grows while you breathe in and shrinks while you breathe out.
        val circle = View(service).apply {
            background = GradientDrawable().apply {
                shape = GradientDrawable.OVAL
                setColor(0x557CF5C8)
                setStroke(service.dp(3), Palette.mint)
            }
        }
        val breathText = text("Breathe in", 18f, Palette.text, bold = true)
        val breathBox = FrameLayout(service).apply {
            addView(circle, FrameLayout.LayoutParams(service.dp(150), service.dp(150), Gravity.CENTER))
            addView(breathText, FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER))
        }
        var breathingIn = true
        breathing = ValueAnimator.ofFloat(0.6f, 1f).apply {
            duration = 4000
            repeatCount = ValueAnimator.INFINITE
            repeatMode = ValueAnimator.REVERSE
            interpolator = AccelerateDecelerateInterpolator()
            addUpdateListener {
                val s = it.animatedValue as Float
                circle.scaleX = s
                circle.scaleY = s
            }
            addListener(object : AnimatorListenerAdapter() {
                override fun onAnimationRepeat(animation: Animator) {
                    breathingIn = !breathingIn
                    breathText.text = if (breathingIn) "Breathe in" else "Breathe out"
                }
            })
        }

        val wait = text("", 14f, Palette.textDim)
        val done = service.pillButton("I'm done for now", filled = true).apply {
            textSize = 16f
            setPadding(service.dp(20), service.dp(15), service.dp(20), service.dp(15))
            setOnClickListener {
                hide()
                onDone()
            }
        }
        val more = service.pillButton("${ReelBrake.EXTRA_REELS} more reels", filled = false).apply {
            alpha = 0.4f
            isEnabled = false
            setOnClickListener {
                if (!isEnabled) return@setOnClickListener
                hide()
                onMore()
            }
        }

        val column = LinearLayout(service).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(service.dp(28), service.dp(24), service.dp(28), service.dp(24))
            addView(brain, LinearLayout.LayoutParams(service.dp(130), service.dp(120)))
            addView(title, matchWidth(top = 8))
            addView(subtitle, matchWidth(top = 8))
            addView(breathBox, LinearLayout.LayoutParams(service.dp(200), service.dp(200)).apply { topMargin = service.dp(20) })
            addView(wait, matchWidth(top = 12))
            addView(done, matchWidth(top = 18))
            addView(more, matchWidth(top = 10))
        }
        val view = FrameLayout(service).apply {
            background = GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, intArrayOf(0xFC150F33.toInt(), 0xFC271B5A.toInt()))
            isClickable = true // swallow touches so the reels underneath cannot be scrolled
            addView(column, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER))
        }

        val params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
                WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
            PixelFormat.TRANSLUCENT,
        )
        root = view
        windowManager.addView(view, params)
        view.alpha = 0f
        view.animate().alpha(1f).setDuration(350).start()
        breathing?.start()

        var left = ReelBrake.PAUSE_SECONDS
        val tick = object : Runnable {
            override fun run() {
                if (left > 0) {
                    wait.text = "You can keep going in $left s"
                    left--
                    handler.postDelayed(this, 1000)
                } else {
                    wait.text = "Your call. I'm here either way."
                    more.isEnabled = true
                    more.animate().alpha(1f).setDuration(300).start()
                }
            }
        }
        countdown = tick
        handler.post(tick)
    }

    fun hide() {
        val view = root ?: return
        root = null
        shownFor = null
        breathing?.cancel()
        breathing = null
        countdown?.let { handler.removeCallbacks(it) }
        countdown = null
        runCatching { windowManager.removeView(view) }
    }

    private fun text(value: String, size: Float, color: Int, bold: Boolean = false) =
        service.label(value, size, color, bold).apply { gravity = Gravity.CENTER }

    private fun matchWidth(top: Int) = LinearLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT,
    ).apply { topMargin = service.dp(top) }
}
