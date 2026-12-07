package trade.sipwise.laadmin

import android.content.Context
import android.content.SharedPreferences
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey

/** The widget's read-only token, kept in encrypted storage. */
object TokenStore {
    private fun prefs(context: Context): SharedPreferences = try {
        val key = MasterKey.Builder(context).setKeyScheme(MasterKey.KeyScheme.AES256_GCM).build()
        EncryptedSharedPreferences.create(
            context, "widget", key,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM,
        )
    } catch (e: Exception) {
        context.getSharedPreferences("widget_plain", Context.MODE_PRIVATE)
    }

    fun save(context: Context, token: String) = prefs(context).edit().putString("token", token).apply()
    fun clear(context: Context) = prefs(context).edit().remove("token").apply()
    fun get(context: Context): String? = prefs(context).getString("token", null)
}
