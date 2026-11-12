package com.alphamind.app

import android.accessibilityservice.AccessibilityService
import android.animation.ValueAnimator
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.WindowManager
import android.view.animation.DecelerateInterpolator
import android.view.animation.OvershootInterpolator
import android.widget.LinearLayout
import android.widget.TextView
import kotlin.math.hypot

/**
 * Cute floating bubble drawn over other apps: the brain mascot plus today's reel total.
 * Drag it anywhere; it snaps to the nearest screen edge and remembers where you left it. Tap it to
 * open or close the little caption. Uses the accessibility overlay window type, so it needs no extra
 * "draw over other apps" permission.
 */
class CounterOverlay(private val service: AccessibilityService, private val store: CountStore) {

    private val windowManager = service.getSystemService(WindowManager::class.java)
    private val touchSlop = ViewConfiguration.get(service).scaledTouchSlop

    private var bubble: LinearLayout? = null
    private var params: WindowManager.LayoutParams? = null
    private lateinit var brain: BrainView
    private lateinit var number: TextView
    private lateinit var caption: TextView
    private var background: GradientDrawable? = null
    private var shownTotal = -1
    private var snapAnimator: ValueAnimator? = null

    fun show(total: Int) {
        val view = bubble ?: createBubble().also { bubble = it }
        update(view, total)
    }

    fun hide() {
        val view = bubble ?: return
        bubble = null
        snapAnimator?.cancel()
        shownTotal = -1
        runCatching { windowManager.removeView(view) }
    }

    private fun update(view: View, total: Int) {
        if (total == shownTotal) return
        val mood = BrainMood.forCount(total, store.currentTarget())
        val first = shownTotal < 0
        shownTotal = total

        brain.mood = mood
        number.text = total.toString()
        caption.text = "reels today\n${mood.caption}"
        background?.setStroke(service.dp(2), mood.accent)

        if (!first) {
            brain.bump()
            number.animate().cancel()
            number.scaleX = 1.45f
            number.scaleY = 1.45f
            number.animate().scaleX(1f).scaleY(1f).setDuration(380).setInterpolator(OvershootInterpolator(4f)).start()
        }
        view.contentDescription = "$total reels today"
    }

    private fun createBubble(): LinearLayout {
        brain = BrainView(service, animated = false)
        number = TextView(service).apply {
            textSize = 20f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Palette.text)
            includeFontPadding = false
        }
        caption = TextView(service).apply {
            textSize = 11f
            setTextColor(Palette.textDim)
            visibility = View.GONE
        }
        val column = LinearLayout(service).apply {
            orientation = LinearLayout.VERTICAL
            addView(number)
            addView(caption)
        }
        background = GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            intArrayOf(0xF2241A52.toInt(), 0xF2432A8C.toInt()),
        ).apply { cornerRadius = service.dp(28).toFloat() }

        val root = LinearLayout(service).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(service.dp(6), service.dp(4), service.dp(16), service.dp(4))
            this.background = this@CounterOverlay.background
            addView(brain, LinearLayout.LayoutParams(service.dp(44), service.dp(44)))
            addView(column)
            setOnTouchListener(DragListener())
        }

        val screen = service.resources.displayMetrics
        val layout = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
            PixelFormat.TRANSLUCENT,
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = if (store.overlayX >= 0) store.overlayX.coerceIn(0, screen.widthPixels) else service.dp(EDGE_MARGIN_DP)
            y = if (store.overlayY >= 0) store.overlayY.coerceIn(0, screen.heightPixels) else service.dp(120)
        }
        params = layout
        windowManager.addView(root, layout)

        // Pop in.
        root.alpha = 0f
        root.scaleX = 0.5f
        root.scaleY = 0.5f
        root.animate().alpha(1f).scaleX(1f).scaleY(1f).setDuration(320).setInterpolator(OvershootInterpolator(2.5f)).start()
        return root
    }

    private fun toggleCaption(view: View) {
        caption.visibility = if (caption.visibility == View.VISIBLE) View.GONE else View.VISIBLE
        // The bubble grows or shrinks; once it has re-measured, make sure it still fits on screen.
        view.post { snapToEdge(view, animate = true) }
    }

    private fun snapToEdge(view: View, animate: Boolean) {
        val p = params ?: return
        val screen = service.resources.displayMetrics
        val margin = service.dp(EDGE_MARGIN_DP)
        val maxX = (screen.widthPixels - view.width).coerceAtLeast(0)
        val maxY = (screen.heightPixels - view.height).coerceAtLeast(0)
        val targetX = if (p.x + view.width / 2 < screen.widthPixels / 2) margin else maxX - margin
        val targetY = p.y.coerceIn(0, maxY)
        val startX = p.x
        val startY = p.y

        snapAnimator?.cancel()
        if (!animate) {
            p.x = targetX.coerceIn(0, maxX)
            p.y = targetY
            runCatching { windowManager.updateViewLayout(view, p) }
            store.saveOverlayPosition(p.x, p.y)
            return
        }
        snapAnimator = ValueAnimator.ofFloat(0f, 1f).apply {
            duration = 280
            interpolator = OvershootInterpolator(1.4f)
            addUpdateListener {
                val t = it.animatedValue as Float
                p.x = (startX + (targetX - startX) * t).toInt().coerceIn(0, maxX)
                p.y = (startY + (targetY - startY) * t).toInt().coerceIn(0, maxY)
                runCatching { windowManager.updateViewLayout(view, p) }
            }
            addListener(object : android.animation.AnimatorListenerAdapter() {
                override fun onAnimationEnd(animation: android.animation.Animator) {
                    store.saveOverlayPosition(p.x, p.y)
                }
            })
            start()
        }
    }

    private inner class DragListener : View.OnTouchListener {
        private var startX = 0
        private var startY = 0
        private var downX = 0f
        private var downY = 0f
        private var dragging = false

        override fun onTouch(v: View, e: MotionEvent): Boolean {
            val p = params ?: return false
            val screen = service.resources.displayMetrics
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    snapAnimator?.cancel()
                    startX = p.x
                    startY = p.y
                    downX = e.rawX
                    downY = e.rawY
                    dragging = false
                    v.animate().scaleX(1.12f).scaleY(1.12f).setDuration(120).start()
                }
                MotionEvent.ACTION_MOVE -> {
                    val dx = e.rawX - downX
                    val dy = e.rawY - downY
                    if (!dragging && hypot(dx, dy) > touchSlop) dragging = true
                    if (dragging) {
                        p.x = (startX + dx).toInt().coerceIn(0, (screen.widthPixels - v.width).coerceAtLeast(0))
                        p.y = (startY + dy).toInt().coerceIn(0, (screen.heightPixels - v.height).coerceAtLeast(0))
                        runCatching { windowManager.updateViewLayout(v, p) }
                    }
                }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                    v.animate().scaleX(1f).scaleY(1f).setDuration(220).setInterpolator(DecelerateInterpolator()).start()
                    if (e.actionMasked == MotionEvent.ACTION_UP) {
                        if (dragging) snapToEdge(v, animate = true) else toggleCaption(v)
                    }
                }
            }
            return true
        }
    }

    private companion object {
        const val EDGE_MARGIN_DP = 10
    }
}
