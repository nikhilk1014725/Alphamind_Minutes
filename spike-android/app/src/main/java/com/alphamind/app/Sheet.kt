package com.alphamind.app

import android.app.Activity
import android.app.Dialog
import android.graphics.Color
import android.graphics.drawable.ColorDrawable
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.Window
import android.view.animation.DecelerateInterpolator
import android.widget.LinearLayout

/**
 * A bottom sheet in the app's own look: dark purple, rounded top, soft handle, slide-up entrance.
 * Used in place of the plain system dialogs. [body] adds the content under the title and message;
 * it receives a function that closes the sheet.
 */
fun Activity.showSheet(title: String, message: String? = null, body: (LinearLayout, () -> Unit) -> Unit): Dialog {
    val dialog = Dialog(this)
    dialog.requestWindowFeature(Window.FEATURE_NO_TITLE)

    val sheet = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(22), dp(10), dp(22), dp(22))
        background = GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, intArrayOf(0xFF2E2266.toInt(), 0xFF1E1648.toInt())).apply {
            val r = dp(28).toFloat()
            cornerRadii = floatArrayOf(r, r, r, r, 0f, 0f, 0f, 0f)
            setStroke(dp(1), Palette.cardStroke)
        }
    }
    sheet.addView(View(this).apply { background = roundRect(0x55FFFFFF, dp(2).toFloat()) },
        LinearLayout.LayoutParams(dp(40), dp(4)).apply {
            gravity = Gravity.CENTER_HORIZONTAL
            bottomMargin = dp(16)
        })
    sheet.addView(label(title, 21f, Palette.text, bold = true))
    message?.let {
        sheet.addView(label(it, 14f, Palette.textDim).apply { setPadding(0, dp(6), 0, 0) })
    }
    body(sheet) { dialog.dismiss() }

    dialog.setContentView(sheet)
    dialog.window?.apply {
        setBackgroundDrawable(ColorDrawable(Color.TRANSPARENT))
        decorView.setPadding(0, 0, 0, 0)
        setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
        setGravity(Gravity.BOTTOM)
        setDimAmount(0.6f)
    }
    dialog.show()

    sheet.translationY = dp(90).toFloat()
    sheet.alpha = 0f
    sheet.animate().translationY(0f).alpha(1f).setDuration(320).setInterpolator(DecelerateInterpolator()).start()
    return dialog
}

/** A full-width pill button for use inside a sheet. */
fun Activity.sheetButton(text: String, filled: Boolean, onClick: () -> Unit): View =
    pillButton(text, filled).apply {
        textSize = 16f
        setPadding(dp(20), dp(14), dp(20), dp(14))
        setOnClickListener { onClick() }
    }

fun Activity.sheetLine(symbol: String, symbolColor: Int, text: String): View = LinearLayout(this).apply {
    orientation = LinearLayout.HORIZONTAL
    gravity = Gravity.CENTER_VERTICAL
    setPadding(0, dp(6), 0, dp(6))
    addView(label(symbol, 16f, symbolColor, bold = true), LinearLayout.LayoutParams(dp(26), ViewGroup.LayoutParams.WRAP_CONTENT))
    addView(label(text, 14f, Palette.text), LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
}
