package com.alphamind.app

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.text.SpannableString
import android.text.Spanned
import android.text.style.ForegroundColorSpan
import android.view.Gravity
import android.widget.TextView

/** [text] with its first [part] painted in [color], for headlines that stress one number. */
fun highlight(text: String, part: String, color: Int): CharSequence {
    val spannable = SpannableString(text)
    val start = text.indexOf(part)
    if (start >= 0) spannable.setSpan(ForegroundColorSpan(color), start, start + part.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
    return spannable
}

fun Context.label(text: String, size: Float, color: Int, bold: Boolean = false) = TextView(this).apply {
    this.text = text
    textSize = size
    setTextColor(color)
    if (bold) typeface = Typeface.DEFAULT_BOLD
}

fun Context.pillButton(text: String, filled: Boolean) = TextView(this).apply {
    this.text = text
    textSize = 14f
    typeface = Typeface.DEFAULT_BOLD
    gravity = Gravity.CENTER
    setPadding(dp(20), dp(10), dp(20), dp(10))
    if (filled) {
        setTextColor(0xFF1A1438.toInt())
        background = roundRect(Palette.mint, dp(22).toFloat())
    } else {
        setTextColor(Palette.text)
        background = roundRect(Color.TRANSPARENT, dp(22).toFloat(), Palette.lavender, dp(1))
    }
    addPressEffect()
}
