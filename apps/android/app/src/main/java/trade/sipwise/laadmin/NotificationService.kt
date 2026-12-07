package trade.sipwise.laadmin

import com.google.androidbrowserhelper.trusted.DelegationService

/** Lets Chrome hand the admin's Web Push notifications to this app, so they appear as LA Admin notifications with their buttons. */
class NotificationService : DelegationService()
