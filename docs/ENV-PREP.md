# Environment prep done ahead of Claude's phases

Facts verified live on 2026-12-08 between phase 3 and phase 4. Claude should read this
instead of asking me to redo these steps.

## Already done, do not redo

- `.env.local` exists at the project root with exactly the three variables from phase 5.2:
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`.
  `.env.example` is committed with the same three keys and empty values.
- `.gitignore` already ignores `.env*`, so `.env.local` never reaches git. Verified with `git status`.
- `lib/brand.ts` and `app/page.tsx` exist from phase 3, and `npm run typecheck` passes.
- Phase 5.3 packages are installed: `@supabase/supabase-js` 2.120.0 and `@supabase/ssr` 0.12.7. Supabase CLI is available as `npx supabase` (3.5.0), not yet linked to the project.
- Connectivity checked from this machine with the publishable key: `auth/v1/health` answers as GoTrue v2.199.0, and `rest/v1/profiles` returns PGRST205 (table not found), which proves the key is accepted and the database is still empty. `npm run typecheck` still passes after the install.

## Supabase (project `safqa-eu`)

- Ref `ulpgwgfpgkilsaizarym`, project URL `https://ulpgwgfpgkilsaizarym.supabase.co`.
- Region West EU (Ireland), compute NANO, dashboard status Healthy.
- API keys: the project uses the new key format. The publishable key starts `sb_publishable_`
  and is safe in the browser; the secret key starts `sb_secret_` and must only ever be used
  server-side. Legacy anon/service_role keys still exist and are being retired in early 2027.
- Auth: Email provider enabled. "Confirm email" is ON, so signup requires the confirmation link.
  No custom SMTP is configured, so templates are Supabase's defaults and cannot be edited until
  SMTP is set up.
- Auth email rate limit, read from the project's own Rate Limits page: **2 emails per hour**.
  SMS limit 30/hour (unused). Token refresh 150/hour, verifications 30/hour.

## Email sending (decided, see DECISIONS.md)

Brevo is parked: its SMTP keys are gated behind a phone verification the user will not do.
The build runs on Supabase's built-in auth mail (2 emails/hour, auth emails only) as the bridge.
Mailjet stays in reserve. This matters for the email phase: do not design around Brevo SMTP.

## Vercel

- Hobby plan, team `safqa` (slug `safqa5`), no card.
- Vercel CLI 68.7.0 runs in this environment (`npx vercel@latest --version`).
- GitHub is blocked from here (DataDome "Access is temporarily restricted" on two browser
  configs), so phase 18's "import the Git repository" route cannot be followed as written.
  The CLI route works and is already proven: logged in with `vercel login` (device code plus a
  code from the user's Gmail), then `vercel deploy` from the project folder.
- **Already deployed.** The first deploy created the project `safqa` under team `safqa5` and
  assigned it production: **https://safqa-woad.vercel.app**. The page it serves is the phase-3
  brand page, nothing more. So the deploy phase is about env vars and redeploying, not about
  first setup: `vercel env add` for the three NEXT_PUBLIC_* values (or the dashboard), then
  `vercel deploy --prod`.
- The three `NEXT_PUBLIC_*` variables are already set in the Vercel project for the Production
  environment (`vercel env ls` shows them). After code lands, a `vercel deploy --prod` is enough;
  there is no need to re-enter them.
- Left over from phase 3 and still visible on the live URL: the page title is "Create Next App"
  (layout metadata never changed) and IBM Plex Sans Arabic is not loaded yet, so the Arabic
  falls back to a system font.
