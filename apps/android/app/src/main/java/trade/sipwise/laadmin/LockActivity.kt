package trade.sipwise.laadmin

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat

/**
 * The lock screen. Tapping the app icon opens this: fingerprint, face or phone PIN, then the admin.
 * The admin page also opens it (lmsadmin://lock) after five minutes in the background; then it just closes on success.
 */
class LockActivity : AppCompatActivity() {
    private val relock get() = intent?.data?.host == "lock"
    private val forward get() = intent?.getStringExtra(EXTRA_FORWARD)

    private val notificationPermission = registerForActivityResult(ActivityResultContracts.RequestPermission()) { openAdmin() }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val allowed = BiometricManager.Authenticators.BIOMETRIC_WEAK or BiometricManager.Authenticators.DEVICE_CREDENTIAL
        if (BiometricManager.from(this).canAuthenticate(allowed) != BiometricManager.BIOMETRIC_SUCCESS) {
            // The phone has no screen lock set, so there is nothing to ask for.
            unlocked()
            return
        }
        val prompt = BiometricPrompt(this, ContextCompat.getMainExecutor(this), object : BiometricPrompt.AuthenticationCallback() {
            override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) = unlocked()
            override fun onAuthenticationError(errorCode: Int, errString: CharSequence) = denied()
        })
        prompt.authenticate(
            BiometricPrompt.PromptInfo.Builder()
                .setTitle(getString(R.string.unlock_title))
                .setSubtitle(getString(R.string.unlock_subtitle))
                .setAllowedAuthenticators(allowed)
                .build(),
        )
    }

    private fun unlocked() {
        Lock.markUnlocked(this)
        if (relock) { finish(); return }
        val asked = getSharedPreferences("app", MODE_PRIVATE)
        if (Build.VERSION.SDK_INT >= 33 && !asked.getBoolean("askedNotifications", false) &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) {
            asked.edit().putBoolean("askedNotifications", true).apply()
            notificationPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
        } else openAdmin()
    }

    private fun openAdmin() {
        val open = Intent(this, LauncherEntryActivity::class.java).setAction(Intent.ACTION_VIEW)
        forward?.let { open.data = Uri.parse(it) }
        startActivity(open)
        finish()
    }

    private fun denied() {
        Lock.reset(this)
        if (relock) {
            // Cancelled on the "locked" screen: leave the admin by going to the home screen.
            startActivity(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            finish()
        } else finishAndRemoveTask()
    }

    companion object { const val EXTRA_FORWARD = "forward" }
}
