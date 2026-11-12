package com.alphamind.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.view.View
import android.widget.RemoteViews

/** Home-screen widget: today's reel total across all apps, plus the brain's current mood. */
class ReelWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(context: Context, manager: AppWidgetManager, appWidgetIds: IntArray) {
        manager.updateAppWidget(appWidgetIds, buildViews(context))
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        // New day: counts start from zero, so redraw right away instead of waiting for the next scheduled update.
        if (intent.action == Intent.ACTION_DATE_CHANGED) refresh(context)
    }

    companion object {
        fun refresh(context: Context) {
            val manager = AppWidgetManager.getInstance(context)
            val ids = manager.getAppWidgetIds(ComponentName(context, ReelWidgetProvider::class.java))
            if (ids.isNotEmpty()) manager.updateAppWidget(ids, buildViews(context))
        }

        private fun buildViews(context: Context): RemoteViews {
            val store = CountStore(context)
            val total = store.total()
            val target = store.currentTarget()
            val mood = BrainMood.forCount(total, target)

            val views = RemoteViews(context.packageName, R.layout.widget_reels)
            views.setImageViewBitmap(R.id.widget_brain, brainBitmap(context, mood))
            views.setTextViewText(R.id.widget_count, total.toString())
            views.setTextViewText(R.id.widget_label, "reels today · stay under $target")
            views.setTextViewText(R.id.widget_mood, mood.caption)
            views.setTextColor(R.id.widget_mood, mood.accent)

            val open = PendingIntent.getActivity(
                context, 0, Intent(context, MainActivity::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
            )
            views.setOnClickPendingIntent(R.id.widget_root, open)
            return views
        }

        /** Draws the mascot into a bitmap, because widgets cannot host custom views. */
        private fun brainBitmap(context: Context, mood: BrainMood): Bitmap {
            val size = context.dp(80)
            val view = BrainView(context, animated = false)
            view.mood = mood
            view.measure(View.MeasureSpec.makeMeasureSpec(size, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(size, View.MeasureSpec.EXACTLY))
            view.layout(0, 0, size, size)
            val bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888)
            view.draw(Canvas(bitmap))
            return bitmap
        }
    }
}
