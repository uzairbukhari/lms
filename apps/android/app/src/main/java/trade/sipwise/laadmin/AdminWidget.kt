package trade.sipwise.laadmin

import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.pm.ShortcutInfoCompat
import androidx.core.content.pm.ShortcutManagerCompat
import androidx.core.graphics.drawable.IconCompat
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.action.clickable
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.GlanceAppWidgetReceiver
import androidx.glance.appwidget.LinearProgressIndicator
import androidx.glance.appwidget.action.actionStartActivity
import androidx.glance.appwidget.provideContent
import androidx.glance.appwidget.updateAll
import androidx.glance.background
import androidx.glance.layout.Column
import androidx.glance.layout.Row
import androidx.glance.layout.Spacer
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.fillMaxWidth
import androidx.glance.layout.height
import androidx.glance.layout.padding
import androidx.glance.layout.width
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.glance.unit.ColorProvider
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private val Ink = ColorProvider(Color(0xFF0F172A))
private val Muted = ColorProvider(Color(0xFF475569))
private val Brand = ColorProvider(Color(0xFF4338CA))
private val Track = ColorProvider(Color(0xFFE2E8F0))
private val Alert = ColorProvider(Color(0xFFB45309))

/** Home-screen widget: each child's minutes today against the 45-minute goal, and how many things need you. */
class AdminWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        val summary = withContext(Dispatchers.IO) { SummaryClient.fetch(context) }
        if (summary is Summary.Ok) publishChildShortcuts(context, summary.children)
        provideContent { WidgetContent(context, summary) }
    }

    companion object {
        fun refreshAsync(context: Context) {
            val app = context.applicationContext
            CoroutineScope(Dispatchers.IO).launch { runCatching { AdminWidget().updateAll(app) } }
        }

        private fun link(context: Context, path: String) =
            actionStartActivity(
                Intent(context, LauncherEntryActivity::class.java)
                    .setAction(Intent.ACTION_VIEW)
                    .setData(Uri.parse("https://${BuildConfig.SITE_HOST}$path")),
            )

        /** Long-press the app icon: one shortcut per child, next to Today and Import lesson. */
        private fun publishChildShortcuts(context: Context, kids: List<Child>) {
            runCatching {
                val shortcuts = kids.take(3).map {
                    ShortcutInfoCompat.Builder(context, "child-${it.id}")
                        .setShortLabel(it.name)
                        .setLongLabel("${it.name}'s progress")
                        .setIcon(IconCompat.createWithResource(context, R.mipmap.ic_launcher))
                        .setIntent(
                            Intent(context, LauncherEntryActivity::class.java)
                                .setAction(Intent.ACTION_VIEW)
                                .setData(Uri.parse("https://${BuildConfig.SITE_HOST}/admin/students/${it.id}")),
                        )
                        .build()
                }
                ShortcutManagerCompat.setDynamicShortcuts(context, shortcuts)
            }
        }

        @Composable
        private fun WidgetContent(context: Context, summary: Summary) {
            Column(
                modifier = GlanceModifier.fillMaxSize().background(Color.White).padding(12.dp).clickable(link(context, "/admin/today")),
            ) {
                Text("Learning today", style = TextStyle(color = Brand, fontSize = 12.sp, fontWeight = FontWeight.Bold))
                Spacer(GlanceModifier.height(6.dp))
                when (summary) {
                    is Summary.Ok -> {
                        if (summary.children.isEmpty()) Text("No children yet", style = TextStyle(color = Muted, fontSize = 13.sp))
                        summary.children.forEach { c ->
                            Row(modifier = GlanceModifier.fillMaxWidth()) {
                                Text(c.name, style = TextStyle(color = Ink, fontSize = 14.sp, fontWeight = FontWeight.Medium), modifier = GlanceModifier.defaultWeight())
                                Text("${c.minutes}/${c.goal} min", style = TextStyle(color = Muted, fontSize = 13.sp))
                            }
                            Spacer(GlanceModifier.height(3.dp))
                            LinearProgressIndicator(
                                progress = (c.minutes.toFloat() / c.goal.coerceAtLeast(1)).coerceIn(0f, 1f),
                                modifier = GlanceModifier.fillMaxWidth().height(6.dp),
                                color = Brand,
                                backgroundColor = Track,
                            )
                            Spacer(GlanceModifier.height(8.dp))
                        }
                        val parts = buildList {
                            if (summary.stuck > 0) add("${summary.stuck} stuck")
                            if (summary.approvals > 0) add("${summary.approvals} to approve")
                        }
                        Text(
                            if (parts.isEmpty()) "All clear" else parts.joinToString(" · "),
                            style = TextStyle(color = if (parts.isEmpty()) Muted else Alert, fontSize = 13.sp, fontWeight = FontWeight.Medium),
                        )
                    }
                    Summary.Reconnect -> Text(context.getString(R.string.widget_reconnect), style = TextStyle(color = Muted, fontSize = 13.sp))
                    Summary.Offline -> Text(context.getString(R.string.widget_offline), style = TextStyle(color = Muted, fontSize = 13.sp))
                }
            }
        }
    }
}

class AdminWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = AdminWidget()
}
