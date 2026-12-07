package trade.sipwise.laadmin

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity

/** lmsadmin://widget?token=... : the admin's "Connect widget" button sends the token here. */
class LinkActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val token = intent?.data?.getQueryParameter("token")
        if (token != null && token.startsWith("lmsw_")) {
            TokenStore.save(this, token)
            AdminWidget.refreshAsync(this)
            Toast.makeText(this, "Widget connected", Toast.LENGTH_SHORT).show()
        }
        finish()
    }
}
