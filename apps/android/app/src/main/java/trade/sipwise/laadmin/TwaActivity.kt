package trade.sipwise.laadmin

import android.net.Uri
import com.google.androidbrowserhelper.trusted.LauncherActivity

/** Opens the admin in a Trusted Web Activity. It adds the app version to the address so the admin can tell if an update is waiting. */
class TwaActivity : LauncherActivity() {
    override fun getLaunchingUrl(): Uri =
        super.getLaunchingUrl().buildUpon().appendQueryParameter("av", BuildConfig.VERSION_NAME).build()
}
