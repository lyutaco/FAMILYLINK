# FamilyLink

FamilyLink is a no-build web app for a family profile, relationship tree, event calendar, chat, and scheduled message drafts.

## Local preview

Open `index.html` in a browser. The browser-only preview uses the passcode `2026` and stores its profile, events, chat, and message drafts on that device.

## Connect Supabase chat and scheduled messages

The project includes a Supabase Edge Function and SQL schema for shared family chat and scheduled-message records. The chat refreshes from Supabase every 15 seconds. The Christmas and New Year records are seeded for **09:00 Africa/Nairobi** on December 25, 2026 and January 1, 2027.

1. In `supabase-config.js`, set `supabaseUrl` to your project URL (for example `https://project-ref.supabase.co`) and `anonKey` to the project's publishable/anon key. Do not put the service-role key here.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Install and link the Supabase CLI to your project.
4. Configure the Edge Function secrets, including the passcode and the exact HTTPS website origin:

   ```powershell
   supabase secrets set FAMILY_PASSCODE=2026 FAMILYLINK_ALLOWED_ORIGIN=https://your-site.example
   ```

5. Deploy the API:

   ```powershell
   supabase functions deploy family-api --no-verify-jwt
   ```

The function keeps database access behind the server-side passcode check and rate-limits failed attempts. The shared four-digit code is still weak; do not use it to protect highly sensitive information.

## SMS and other limitations

- Scheduled rows are stored in Supabase, but **no SMS is sent yet**. An SMS/WhatsApp provider and a scheduled server-side sender still need to be configured. Each saved recipient must have opted in.
- Profiles, profile photos, and calendar events remain browser-local; this integration shares chat and scheduled-message records only.
- Browser event alerts only work on the device that granted permission while the app is open. They are not family-wide notifications.
- Serve the app over HTTPS for browser notifications. Never expose the Supabase service-role key or SMS provider secrets in browser files.
