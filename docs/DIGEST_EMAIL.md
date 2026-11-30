# Weekly summary email

The same summary is always on the admin **Progress** page. To also get it by email every Saturday at 11:00 Pakistan time (06:00 UTC), do this once:

1. In the Cloudflare dashboard, open your domain, then **Email > Email Routing**, and enable it.
2. Add your own address as a **destination address** and click the verification link Cloudflare emails you.
3. In `worker/wrangler.jsonc` add `"send_email": [{ "name": "DIGEST_EMAIL", "destination_address": "you@example.com" }]`.
4. Set the variables `DIGEST_TO` (your verified address) and `DIGEST_FROM` (any address on your domain, such as `learning@yourdomain.com`).
5. Deploy. On the Progress page, "Email me this summary" sends one straight away to check it works.

Until then the Saturday job does nothing, and nothing breaks.
