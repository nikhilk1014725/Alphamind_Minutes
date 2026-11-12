package com.alphamind.app

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.drawable.GradientDrawable
import android.view.MotionEvent
import android.view.View
import android.view.animation.DecelerateInterpolator
import android.view.animation.OvershootInterpolator

fun Context.dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

fun roundRect(color: Int, radiusPx: Float, strokeColor: Int = 0, strokePx: Int = 0) = GradientDrawable().apply {
    setColor(color)
    cornerRadius = radiusPx
    if (strokePx > 0) setStroke(strokePx, strokeColor)
}

fun gradientRect(top: Int, bottom: Int, radiusPx: Float = 0f) =
    GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, intArrayOf(top, bottom)).apply { cornerRadius = radiusPx }

/** Shrinks a view a little while it is pressed and lets it spring back, so buttons feel squishy. */
fun View.addPressEffect() {
    setOnTouchListener { v, e ->
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> v.animate().scaleX(0.95f).scaleY(0.95f).setDuration(90).start()
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL ->
                v.animate().scaleX(1f).scaleY(1f).setDuration(220).setInterpolator(OvershootInterpolator(3f)).start()
        }
        false
    }
}

/** Rounded progress bar that slides to its new value. */
class ProgressPill(context: Context) : View(context) {
    private val track = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0x26FFFFFF }
    private val fill = Paint(Paint.ANTI_ALIAS_FLAG)
    private var shown = 0f
    private var animator: ValueAnimator? = null

    var color: Int = Palette.mint
        set(value) {
            field = value
            invalidate()
        }

    fun setProgress(target: Float) {
        animator?.cancel()
        animator = ValueAnimator.ofFloat(shown, target.coerceIn(0f, 1f)).apply {
            duration = 600
            interpolator = DecelerateInterpolator()
            addUpdateListener {
                shown = it.animatedValue as Float
                invalidate()
            }
            start()
        }
    }

    override fun onDraw(canvas: Canvas) {
        val h = height.toFloat()
        val w = width.toFloat()
        canvas.drawRoundRect(0f, 0f, w, h, h / 2f, h / 2f, track)
        if (shown > 0f) {
            fill.color = color
            canvas.drawRoundRect(0f, 0f, maxOf(h, w * shown), h, h / 2f, h / 2f, fill)
        }
    }
}
