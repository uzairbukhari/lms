package trade.sipwise.laadmin

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity

/**
 * The front door for every link into /admin. If the fingerprint was accepted in the last five minutes it opens the
 * admin straight away; otherwise it asks for the fingerprint first and then forwards the same link.
 */
class LauncherEntryActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val link = intent?.data
        if (Lock.isValid(this)) {
            val open = Intent(this, TwaActivity::class.java).setAction(Intent.ACTION_VIEW)
            if (link != null) open.data = link
            startActivity(open)
            AdminWidget.refreshAsync(this)
        } else {
            startActivity(Intent(this, LockActivity::class.java).putExtra(LockActivity.EXTRA_FORWARD, link?.toString()))
        }
        finish()
    }
}
