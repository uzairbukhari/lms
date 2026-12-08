package trade.sipwise.laadmin

import android.content.Context
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

data class Child(val id: String, val name: String, val minutes: Int, val goal: Int)

sealed interface Summary {
    data class Ok(val children: List<Child>, val stuck: Int, val approvals: Int) : Summary
    /** No token yet, or it was switched off in the admin. */
    data object Reconnect : Summary
    data object Offline : Summary
}

/** Reads the read-only numbers for the widget (/api/widget/summary). */
object SummaryClient {
    fun fetch(context: Context): Summary {
        val token = TokenStore.get(context) ?: return Summary.Reconnect
        return try {
            val conn = URL("https://${BuildConfig.SITE_HOST}/api/widget/summary").openConnection() as HttpURLConnection
            conn.connectTimeout = 10_000
            conn.readTimeout = 10_000
            conn.setRequestProperty("Authorization", "Bearer $token")
            conn.setRequestProperty("Accept", "application/json")
            when (conn.responseCode) {
                200 -> {
                    val json = JSONObject(conn.inputStream.bufferedReader().use { it.readText() })
                    val kids = json.getJSONArray("children")
                    Summary.Ok(
                        children = (0 until kids.length()).map {
                            val k = kids.getJSONObject(it)
                            Child(k.getString("id"), k.getString("name"), k.getInt("minutes"), k.getInt("goal"))
                        },
                        stuck = json.optInt("stuck"),
                        approvals = json.optInt("approvals"),
                    )
                }
                401 -> { TokenStore.clear(context); Summary.Reconnect }
                else -> Summary.Offline
            }
        } catch (e: Exception) {
            Summary.Offline
        }
    }
}
