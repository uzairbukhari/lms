package trade.sipwise.laadmin

import android.content.Context

/** Remembers when the fingerprint was last accepted. A link into the admin within five minutes of that skips the prompt. */
object Lock {
    private const val PREFS = "lock"
    private const val KEY = "unlockedAt"
    const val VALID_MS = 5 * 60 * 1000L

    fun markUnlocked(context: Context) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putLong(KEY, System.currentTimeMillis()).apply()
    }

    fun reset(context: Context) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().remove(KEY).apply()
    }

    fun isValid(context: Context): Boolean {
        val at = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getLong(KEY, 0L)
        val now = System.currentTimeMillis()
        return at in 1..now && now - at < VALID_MS
    }
}
