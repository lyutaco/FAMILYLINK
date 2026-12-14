# FamilyLink

FamilyLink is a no-build web app for a family profile, relationship tree, event calendar, chat, and scheduled message drafts.

## Local preview

Open `index.html` in a browser. Without Supabase configuration, the browser-only preview uses the passcode `2026` and stores its profile, events, chat, and message drafts on that device. This local passcode does not provide online accounts or secure user roles.

## Connect Supabase accounts, roles, chat, and scheduled messages

The Supabase Edge Function authenticates individual accounts, maintains a family-member activity record, and serves shared chat and scheduled-message data. Enable email/password sign-up and email confirmation in Supabase Auth. The confirmed account whose email matches the server-side owner setting is assigned the owner/superuser role; other accounts are family members. Do not assign the owner role from browser code.
The existing Christmas and New Year schedule records remain seeded for **09:00 Africa/Nairobi** on December 25, 2026 and January 1, 2027.
Set the Supabase Auth Site URL to the hosted HTTPS app URL so email-confirmation links return to FamilyLink.

The owner console classifies a member as **active** when their last authenticated app activity is less than 14 days old, and **dormant** at 14 days or more. Signed-in browsers record activity every five minutes while visible. User accounts and roles are online; family profiles, photos, and calendar events remain stored locally in each browser/account. On the first owner sign-in in a browser, the app copies the existing local preview data into that owner account's browser storage.

1. In `supabase-config.js`, set `supabaseUrl` to your project URL (for example `https://project-ref.supabase.co`) and `anonKey` to the project's publishable/anon key. Do not put the service-role key here.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Install and link the Supabase CLI to your project.
4. Configure the Edge Function secrets, including your owner email and the exact HTTPS website origin:

   ```powershell
   supabase secrets set FAMILY_OWNER_EMAIL=your-owner@example.com FAMILYLINK_ALLOWED_ORIGIN=https://your-site.example
   ```

   Replace the owner-email placeholder with the email you use for your confirmed Supabase account.

5. Deploy the API:

   ```powershell
   supabase functions deploy family-api --no-verify-jwt
   ```

6. If `SUPABASE_ANON_KEY` is not available automatically in the Edge Function environment, set it as a function secret using the project's publishable/anon key. Never use the service-role key in the browser.

The owner role is granted only by matching the authenticated Supabase account email against the server-side `FAMILY_OWNER_EMAIL` secret. The API validates the Supabase access token and checks owner privileges on the server; direct table access is blocked by row-level security.

## SMS and other limitations

- Scheduled rows are stored in Supabase, but **no SMS is sent yet**. An SMS/WhatsApp provider and a scheduled server-side sender still need to be configured. Each saved recipient must have opted in.
- Profiles, profile photos, and calendar events remain browser-local; this integration shares chat and scheduled-message records only.
- Browser event alerts only work on the device that granted permission while the app is open. They are not family-wide notifications.
- Serve the app over HTTPS for browser notifications. Never expose the Supabase service-role key or SMS provider secrets in browser files.
