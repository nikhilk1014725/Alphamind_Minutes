package com.alphamind.app

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RadialGradient
import android.graphics.Shader
import android.view.View
import android.view.animation.LinearInterpolator
import kotlin.math.PI
import kotlin.math.exp
import kotlin.math.min
import kotlin.math.sin

/**
 * AlphaMind's little brain mascot, drawn from scratch. Its face and colour follow [BrainMood].
 * With [animated] on it bobs, blinks and glows; [bump] makes it squish and bounce, e.g. when a reel is counted.
 */
class BrainView(context: Context, private val animated: Boolean = true) : View(context) {

    var mood: BrainMood = BrainMood.FRESH
        set(value) {
            if (field != value) {
                field = value
                onMoodChanged()
                invalidate()
            }
        }

    private var phase = 0f // 0..1 loop, about 3 s
    private var pop = 1f // 0..1 while bouncing, 1 when at rest
    private var popAnimator: ValueAnimator? = null
    private val clock = ValueAnimator.ofFloat(0f, 1f).apply {
        duration = 3000
        repeatCount = ValueAnimator.INFINITE
        interpolator = LinearInterpolator()
        addUpdateListener {
            phase = it.animatedFraction
            invalidate()
        }
    }

    private val fill = Paint(Paint.ANTI_ALIAS_FLAG)
    private val outline = Paint(Paint.ANTI_ALIAS_FLAG)
    private val stroke = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        strokeJoin = Paint.Join.ROUND
    }
    private val ink = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = INK }
    private val white = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.WHITE }
    private val blush = Paint(Paint.ANTI_ALIAS_FLAG)
    private val glow = Paint(Paint.ANTI_ALIAS_FLAG)
    private val path = Path()
    private var dark = 0

    init {
        onMoodChanged()
    }

    fun bump() {
        popAnimator?.cancel()
        popAnimator = ValueAnimator.ofFloat(0f, 1f).apply {
            duration = 550
            addUpdateListener {
                pop = it.animatedValue as Float
                invalidate()
            }
            start()
        }
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        if (animated) clock.start()
    }

    override fun onDetachedFromWindow() {
        clock.cancel()
        popAnimator?.cancel()
        super.onDetachedFromWindow()
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        rebuildGlow()
    }

    private fun onMoodChanged() {
        val hsv = FloatArray(3)
        Color.colorToHSV(mood.bodyColor, hsv)
        hsv[2] *= 0.78f
        dark = Color.HSVToColor(hsv)
        blush.color = if (mood == BrainMood.FRIED) 0x00000000 else 0x88FF6F9E.toInt()
        rebuildGlow()
    }

    private fun rebuildGlow() {
        val s = min(width, height).toFloat()
        if (!animated || s <= 0f) return
        glow.shader = RadialGradient(
            width / 2f, height / 2f, s * GLOW_RADIUS,
            intArrayOf((mood.bodyColor and 0x00FFFFFF) or 0x66000000, mood.bodyColor and 0x00FFFFFF),
            null, Shader.TileMode.CLAMP,
        )
    }

    override fun onDraw(canvas: Canvas) {
        val s = min(width, height).toFloat()
        if (s <= 0f) return
        if (animated) canvas.drawCircle(width / 2f, height / 2f, s * GLOW_RADIUS, glow)

        val bob = if (animated) sin(phase * 2f * PI.toFloat()) * 0.025f else 0f
        var sx = 1f
        var sy = 1f
        if (pop < 1f) {
            val k = exp(-5f * pop) * sin(14f * pop) * 0.22f
            sx = 1f + k
            sy = 1f - k
        }
        canvas.save()
        canvas.translate(width / 2f, height / 2f + (bob + 0.05f) * s)
        canvas.scale(sx, sy)
        drawBody(canvas, s)
        drawFace(canvas, s)
        canvas.restore()
    }

    private fun drawBody(c: Canvas, s: Float) {
        outline.color = dark
        fill.color = mood.bodyColor
        for (l in LOBES) c.drawCircle(l[0] * s, l[1] * s, (l[2] + 0.018f) * s, outline)
        for (l in LOBES) c.drawCircle(l[0] * s, l[1] * s, l[2] * s, fill)

        stroke.color = dark
        stroke.strokeWidth = 0.014f * s
        path.reset()
        path.moveTo(0f, -0.36f * s)
        path.quadTo(-0.05f * s, -0.26f * s, 0f, -0.18f * s)
        path.quadTo(0.05f * s, -0.10f * s, 0f, -0.04f * s)
        c.drawPath(path, stroke)

        if (mood == BrainMood.CRACKING || mood == BrainMood.FRIED) {
            stroke.color = INK
            stroke.strokeWidth = 0.02f * s
            path.reset()
            path.moveTo(0.08f * s, -0.40f * s)
            path.lineTo(0.03f * s, -0.30f * s)
            path.lineTo(0.10f * s, -0.24f * s)
            path.lineTo(0.04f * s, -0.16f * s)
            c.drawPath(path, stroke)
            if (mood == BrainMood.FRIED) {
                path.reset()
                path.moveTo(-0.22f * s, -0.30f * s)
                path.lineTo(-0.16f * s, -0.22f * s)
                path.lineTo(-0.23f * s, -0.16f * s)
                c.drawPath(path, stroke)
            }
        }
    }

    private fun drawFace(c: Canvas, s: Float) {
        val eyeY = 0.04f * s
        val eyeDx = 0.105f * s
        val r = 0.036f * s
        val open = eyeOpenness()

        stroke.color = INK
        stroke.strokeWidth = 0.016f * s
        when (mood) {
            BrainMood.FRESH -> {
                eye(c, -eyeDx, eyeY, r, open)
                eye(c, eyeDx, eyeY, r, open)
            }
            BrainMood.TIRED -> {
                sleepyEye(c, -eyeDx, eyeY, r)
                sleepyEye(c, eyeDx, eyeY, r)
            }
            BrainMood.CRACKING -> {
                eye(c, -eyeDx, eyeY, r * 1.3f, open)
                eye(c, eyeDx, eyeY, r * 1.3f, open)
            }
            BrainMood.FRIED -> {
                cross(c, -eyeDx, eyeY, r)
                cross(c, eyeDx, eyeY, r)
            }
        }

        c.drawOval(-0.20f * s, 0.095f * s, -0.14f * s, 0.135f * s, blush)
        c.drawOval(0.14f * s, 0.095f * s, 0.20f * s, 0.135f * s, blush)

        path.reset()
        when (mood) {
            BrainMood.FRESH -> {
                path.moveTo(-0.05f * s, 0.13f * s)
                path.quadTo(0f, 0.19f * s, 0.05f * s, 0.13f * s)
            }
            BrainMood.TIRED -> {
                path.moveTo(-0.03f * s, 0.15f * s)
                path.lineTo(0.03f * s, 0.15f * s)
            }
            BrainMood.CRACKING, BrainMood.FRIED -> {
                path.moveTo(-0.06f * s, 0.17f * s)
                path.quadTo(-0.03f * s, 0.12f * s, 0f, 0.17f * s)
                path.quadTo(0.03f * s, 0.22f * s, 0.06f * s, 0.17f * s)
            }
        }
        c.drawPath(path, stroke)

        if (mood == BrainMood.TIRED || mood == BrainMood.CRACKING) drawSweat(c, s)
        if (mood == BrainMood.FRIED) drawSteam(c, s)
    }

    /** 1 = open, dips to 0 for a moment once per loop. */
    private fun eyeOpenness(): Float {
        if (!animated) return 1f
        val b = (phase - 0.90f) / 0.06f
        return if (b in 0f..1f) 1f - sin(b * PI.toFloat()) else 1f
    }

    private fun eye(c: Canvas, x: Float, y: Float, r: Float, open: Float) {
        c.save()
        c.scale(1f, maxOf(open, 0.1f), x, y)
        c.drawCircle(x, y, r, ink)
        c.drawCircle(x + r * 0.35f, y - r * 0.35f, r * 0.38f, white)
        c.restore()
    }

    private fun sleepyEye(c: Canvas, x: Float, y: Float, r: Float) {
        path.reset()
        path.moveTo(x - r, y)
        path.quadTo(x, y + r * 1.4f, x + r, y)
        c.drawPath(path, stroke)
    }

    private fun cross(c: Canvas, x: Float, y: Float, r: Float) {
        c.drawLine(x - r, y - r, x + r, y + r, stroke)
        c.drawLine(x - r, y + r, x + r, y - r, stroke)
    }

    private fun drawSweat(c: Canvas, s: Float) {
        val x = 0.30f * s
        val y = -0.12f * s
        val d = 0.025f * s
        sweat.color = SWEAT
        path.reset()
        path.moveTo(x, y - d * 1.8f)
        path.lineTo(x - d, y)
        path.lineTo(x + d, y)
        path.close()
        c.drawPath(path, sweat)
        c.drawCircle(x, y + d * 0.2f, d * 1.05f, sweat)
    }

    private val sweat = Paint(Paint.ANTI_ALIAS_FLAG)

    private fun drawSteam(c: Canvas, s: Float) {
        for (i in 0..2) {
            val t = if (animated) (phase + i / 3f) % 1f else 0.3f + i * 0.2f
            val x = (i - 1) * 0.13f * s + sin(t * 6f) * 0.02f * s
            val y = -0.43f * s - t * 0.06f * s
            white.alpha = ((1f - t) * 150).toInt()
            c.drawCircle(x, y, (0.025f + 0.02f * t) * s, white)
        }
        white.alpha = 255
    }

    private companion object {
        /** Half the view size at most, so the glow fades out before it reaches the view edge and gets clipped. */
        const val GLOW_RADIUS = 0.5f
        val INK = 0xFF3B2A55.toInt()
        val SWEAT = 0xFF8AD8FF.toInt()

        /** Brain lobes as (x, y, radius) in units of the view size, around the view centre. */
        val LOBES = arrayOf(
            floatArrayOf(-0.21f, -0.10f, 0.21f),
            floatArrayOf(0.21f, -0.10f, 0.21f),
            floatArrayOf(0f, -0.17f, 0.23f),
            floatArrayOf(-0.15f, 0.10f, 0.20f),
            floatArrayOf(0.15f, 0.10f, 0.20f),
            floatArrayOf(0f, 0.02f, 0.25f),
        )
    }
}
