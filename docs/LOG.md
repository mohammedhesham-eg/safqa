# سجل رحلة Safqa



## القاعدة

كل خطوة بعملها: التاريخ، عملت إيه، ليه، وإزاي (سطرين)، وصورة في docs/shots/.

أكتب في نفس اليوم. مفيش خطوة من غير سطر هنا.



## القالب

### 2026-00-00 — عنوان الخطوة

- **عملت إيه:**

- **ليه:**

- **إزاي:**

- **صورة:** docs/shots/00-name.png



## الأسبوع 1

### 2026-12-08 — GitHub اتقفل: بديل مؤقت
- **عملت إيه:** جرّبت أعمل حساب GitHub مرتين على إعدادين مختلفين من المتصفح، والاتنين رجعوا صفحة حماية آلية (Access is temporarily restricted). بدل ما أضيّع وقت على الحماية، عملت git محلي جوه مجلد المشروع، ودفعت أول commit فيه كل شغل المرحلة الأولى.
- **ليه:** صفحة التسجيل نفسها بترفض الزيارة، ومش صح إني أحاول ألتف حول حماية موقع. والنشر مش محتاج GitHub: Vercel CLI بيرفع المجلد مباشرة.
- **إزاي:** `git init -b main`، وضبط اسم وإيميل الـgit، و`git add -A`، وcommit واحد برسالة `docs: phase 1`، ونسخة احتياطية بـ`git bundle`.
- **صورة:** مفيش صورة، الخطوة أوامر في التيرمنال.

### 2026-12-08 — إنشاء المشروع (المرحلة 3)

- **عملت إيه:** عملت مشروع Next.js 16.5 جوه مجلد المشروع، وملف lib/brand.ts (الاسم وسطر الاعتماد والألوان)، وصفحة رئيسية بتقرأ منه، وسكربت typecheck.

- **ليه:** عشان أي اسم أو لون يتغير من مكان واحد، وعشان أكتشف أخطاء TypeScript قبل ما تتكلف.

- **إزاي:** شغّلت create-next-app بأعلام جاهزة، وشلت cacheComponents وpartialPrefetching اللي اتولدوا (مش عايز كاش مخفي على صفحات الداتابيز). اتأكدت إن Tailwind 4.3 شغال عن طريق اللودر الرسمي @tailwindcss/turbopack، وإن .env* متتجاهل في git، وإن typecheck وlint بيعدّوا.

- **لسه:** معاينة بصرية في متصفح (مؤجلة لأول نشر على Vercel).

- **دليل:** docs/shots/04-phase3-checks.txt




### 2026-12-08 — الفهم والبحث والبراند

- **عملت إيه:** حلّلت فكرة Safqa (سوق لبيع البيزنس نفسه، بايع مصري ومشتري من أي مكان)، حسمت القرارات الأساسية، عملت بحث سوق، واخترت هوية البراند.

- **ليه:** عشان أعرف المشكلة الحقيقية قبل أي كود. الفكرة بتتوقف على ثقة المشتري الأجنبي، فالمراجعة والتحقق من المستندات هما المنتج.

- **إزاي:** حلّلت الوصف مع Claude، وكتبت قرارات (لغتين، شارات تحقق بدل عرض المستندات، تقييم بـ٣ قيم، بيزنس غير مسجل يتنشر لو معاه مستند رسمي). جمّعت بحث من النت (منافسين زي CompanyExit، وأرقام تقييم من BizBuySell، ومستندات مطلوبة في مصر). اخترت اتجاه براند «الثقة الهادية» (IBM Plex Sans Arabic، تيل وكحلي) ووليّدت رمز لوجو أولي.

- **لسه:** زيارة companyexit.net وOpenSooq وBizBuySell، وسؤال شخص باع أو اشترى بيزنس، ومقارنة نسختين من اللوجو على 32 بكسل.

- **صورة:** docs/shots/01-brief-analysis.png و docs/shots/02-research-summary.png و docs/shots/03-brand-direction.png



## الأسبوع 2



## الأسبوع 3

### Phase 27 - schema and RLS (done, verified against the live database)
Applied 27.1 to 27.6 as written, through the Supabase Management API (SQL Editor equivalent), then verified with catalog queries:
- tables: business_documents, business_photos, businesses, favorites, profiles, purchase_requests
- enums: user_role, business_status, sale_type, valuation
- RLS enabled on all six tables
- policies: profiles 2, businesses 4, business_documents 3, business_photos 3, favorites 3, purchase_requests 3
- indexes: businesses_status_idx, businesses_governorate_idx, businesses_seller_idx, purchase_requests_business_idx
- triggers: on_auth_user_created, profiles_prevent_role_change, businesses_protect_review_fields, businesses_set_updated_at
- functions: handle_new_user, is_admin, prevent_role_change, protect_review_fields, set_updated_at
- businesses has 0 rows
Behaviour test through the REST API with the publishable key: anon select on businesses returns [] (200), anon insert is rejected with "new row violates row-level security policy".
Types regenerated: lib/database.types.ts is now 416 lines with all six tables.

### Phase 28 - real email (BLOCKED at 28.3 and 28.6, code done for 28.4/28.5)
- 28.1 decision taken: Brevo now, domain before delivery.
- 28.2 done earlier: sender mhmdhesham724@gmail.com is Verified in Brevo.
- 28.3 blocked: Supabase SMTP needs a Brevo SMTP key, and Brevo gates SMTP keys behind phone verification.
- Checked again today: Brevo's API keys are gated the same way. The "Generate API key" form opens, and pressing Generate shows "Add a phone number - Verifying your account by phone so you can: ... Create an API key" with text or voice call only. So there is no free send path without the owner's phone or a domain.
- 28.4 done: lib/email.ts (Brevo transactional API, server only, throws when unconfigured).
- 28.5 done: lib/emails.ts with 5 Arabic templates, each calling sendEmail.
- 28.6 cannot run: no way to send a real message, so inbox/Spam and mail-tester checks are pending.
- .env.example carries BREVO_API_KEY, EMAIL_FROM, EMAIL_FROM_NAME, ADMIN_EMAIL as empty placeholders. Nothing to put in Vercel yet.

### Phase 29 - signup and confirmation (mostly done, page-level flow pending)
- 29.2 done: lib/schemas/auth.ts (Arabic messages, zod 4.6.7) and lib/actions/types.ts.
- 29.3 done: lib/actions/auth.ts (register, login, logout server actions).
- 29.4 done in code: app/(auth)/register/page.tsx, app/(auth)/login/page.tsx, app/auth/callback/route.ts, plus an (auth) layout. Arabic copy throughout.
- 29.5 done: proxy.ts now does role-aware route protection (seller/buyer/admin groups, signed-in users bounced off auth pages).
- Verified: typecheck 0, lint 0, production build lists /login, /register, /auth/callback. Signed out, /seller /dashboard /favorites /admin all answer 307 to /login. Both pages render Arabic.
- Real signup verified end to end through the auth API with a real inbox: confirmation email arrived in the Gmail inbox in 3 seconds, the link confirmed the account, and the profiles trigger created the row with role=buyer.
- STILL OPEN: Supabase redirect allow list is empty (`uri_allow_list: ""`), so an emailRedirectTo of /auth/callback is not accepted yet and the emailed link lands on the site root. Setting it needs auth config write permission, which the current build token does not have (403 auth_config_read). Do it from the dashboard: Site URL http://localhost:3000, redirect http://localhost:3000/auth/callback plus the Vercel domain callback. Then re-test the signup flow from /register, not from the API.

### Phase 29 closeout and phase 30 code
- Supabase URL configuration set from the dashboard: Site URL http://localhost:3000, redirect allow list http://localhost:3000/auth/callback and https://safqa-woad.vercel.app/auth/callback. Confirmed through the management API (`uri_allow_list` now holds both).
- Page-level signup exercised for real in headless Chrome against the dev server (scripts/e2e.mjs drives Chrome over CDP): role toggle clicked, fields filled, submit pressed, and the server action's answer rendered in the form. The answer was "email rate limit exceeded" because the two free emails for that hour were already used at 22:44, which is the measured limit doing its job. Provider errors are now mapped to Arabic in registerAction.
- Phase 30 code done: lib/actions/password.ts, app/(auth)/forgot-password/page.tsx, app/(auth)/reset-password/page.tsx. The reset link goes through /auth/callback?next=/reset-password so it stays inside the redirect allow list that already exists.
- Still to verify with a real email (needs the hourly window to reset, ~23:44 EET): signup from the page end to end, and the five-step password reset walkthrough.

### Phase 31 - seller adds a business (done, verified against the live database)
- 31.1: lib/constants.ts (governorates, industries, countries plus Arabic label maps) and lib/schemas/business.ts with Arabic messages and the partial-sale refinement.
- 31.2: lib/actions/business.ts. seller_id comes from the session claims, never from the form; the insert always starts as a draft.
- 31.3: app/(seller)/seller/businesses/new/page.tsx in Arabic, with the partial-sale share field appearing only for a partial sale.
- Verified with a real signed-in seller account driven in headless Chrome: login, open the form, fill it, submit, and land on /seller/businesses/<id>/documents. The row is in the database as draft with asking_price_egp 850000 and the seller's own profile role 'seller'.
- Security check that matters: the same form submitted while signed in as a buyer is refused by RLS ("مقدرناش نحفظ البيزنس") and no row is created, because businesses_insert_own requires the profile role to be seller.
- Test accounts (created with the Admin API, confirmed without spending an email): seller mhmdhesham724+safqaseller@gmail.com, buyer mhmdhesham724+safqatest@gmail.com. Passwords live in /tmp files only.

### Phase 31.4/31.5 and phase 32 - seller dashboard, submit for review, documents and photos (verified live)
- 31.4 app/(seller)/seller/page.tsx lists the seller's listings with Arabic status labels; verified by loading /seller as the seller and seeing the draft row.
- 31.5 lib/actions/submit.ts plus the submit button. Pressing it flipped the listing from draft to pending in the database, and the page confirmed "اتبعت للمراجعة". The admin notification email is wrapped in a try/catch so a missing email provider never blocks a submission.
- 32.1 buckets business-documents (private) and business-photos (public) with owner-scoped policies on storage.objects, applied through the management API.
- 32.2 lib/actions/documents.ts. Uploaded a real PDF from the browser into the commercial register slot; the row landed in business_documents with path <business-id>/commercial_register-<ts>.pdf.
- 32.3 the documents page lists each kind with its files and the upload control.
- 32.4 lib/actions/photos.ts and components/business-photo.tsx. Uploaded a real PNG; the public URL answered 200 image/png with no session, while the same public route for the private documents bucket refuses (NoSuchBucket).

### Phase 33 - admin review (verified live)
- Bootstrap: the first admin account was created with the Admin API and promoted in SQL with the profiles_prevent_role_change trigger disabled for that single statement, then re-enabled. That trigger is why no seller can promote themselves.
- 33.1 app/(admin)/admin/review/page.tsx: the queue listed the pending listing for the admin, and a buyer opening the same URL was sent to /dashboard.
- 33.2 app/(admin)/admin/review/[id]/page.tsx: full listing data plus a one hour signed link per private document. The signed URL downloaded the PDF (200, application/pdf, 193 bytes).
- 33.3 lib/actions/review.ts and review-actions.tsx: approve flipped the listing to approved with reviewed_at/published_at set; reject stored status rejected, the written reason, and reviewed_by. Both confirmed in the database and in the page.
- Deviation: profiles had no email column, so one was added and backfilled from auth.users and handle_new_user now stores it, because the approve/reject emails need the seller's address and auth.users is not readable from the app.
- Emails on approve/reject are wrapped in try/catch: the state change is the source of truth and never depends on a mail provider.

### Phase 34 - admin valuation (verified live)
- 34.1 lib/actions/valuation.ts plus a valuation form on the admin review page. Setting "bargain" with a note saved to the database and the badge rendered on the page with the note under it.
- 34.2 lib/valuation.ts holds the bands (below value under 1x, bargain under 1.5x, fair up to 3x, overpriced above). Checked against a real listing: 1,200,000 asking against 60,000 monthly profit shows 1.67x on the page, which is what the function should return.
- 34.3 components/valuation-badge.tsx and valuation-note.tsx, Arabic labels (غالي / لقطة / أقل من قيمته). Nothing renders when a listing has no valuation.

### Phase 35 - browse and filters (verified live)
- 35.1 lib/queries/businesses.ts: PAGE_SIZE 12, exact count, filters industry / governorate / sale_type / price range / title search, sort newest / price asc / price desc, and the status filter is hard-coded to approved inside the query, so a rejected or pending listing can never reach the public page even if a caller passes something else.
- 35.2 app/(public)/businesses/page.tsx renders the grid, the total, the empty state and the pager.
- 35.3 components/filter-bar.tsx writes every filter into the URL and drops `page` whenever a filter changes.
- 35.4 components/pagination.tsx: previous / next plus "page X of Y", and it renders nothing when there is only one page.
- 35.5 indexes applied through the management API: businesses_status_created_idx, businesses_status_price_idx, businesses_governorate_idx (partial, approved), businesses_industry_idx (partial, approved).
- Verified against the running production build with the real database:
  - /businesses lists the approved Cafe in Maadi and does not list the rejected Pharmacy in Nasr City.
  - ?governorate=Cairo keeps the Cafe; ?governorate=Giza returns the empty state; ?q=Pharmacy returns the empty state (the only Pharmacy listing is rejected, which proves the status filter holds); ?max=500000 returns the empty state against an 850,000 listing.
  - Pagination tested with 12 temporary approved listings inserted for the test and deleted right after: page 1 showed 12 cards and no Cafe, page 2 showed the Cafe, and both buttons were present. After cleanup the list is back to one listing and the pager renders nothing.

### Phase 36 - business page (verified live)
- 36.1 app/(public)/businesses/[id]/page.tsx: published listings only, everything the buyer needs, Arabic labels from the constant maps.
- 36.2 gallery.tsx: all photos in upload order, nothing rendered when a listing has none.
- 36.3 contact.tsx: only the social links from social_links. Nothing on a public page reads business_documents.
- 36.4 purchase-cta.tsx: guest gets "sign in", the seller gets "this is your listing", a signed-in buyer gets the request button and the no-payment note.
- Verified against the production build with real sessions driven in headless Chrome:
  - Approved listing: 200, title and all data rendered, the gallery photo loads from the public bucket (200 image/png), and the page references the documents bucket zero times.
  - Rejected listing, a draft listing and a random id: all three answer a real 404 status with the Arabic not-found page.
  - Guest CTA shows "سجّل دخولك عشان تبعت طلب شراء"; signed in as the seller the page says "ده بيزنسك إنت" and no request button; signed in as the buyer it shows "اطلب الشراء" with the no-payment note.
  - A temporary approved listing with no photos rendered no gallery at all (zero img tags), then was deleted.
- Deviation that mattered: in Next 16 the public loading skeleton wrapped the whole (public) group in a Suspense boundary, so the shell was streamed with status 200 before the page resolved and notFound() could not change it. The skeleton moved to app/(public)/businesses/(browse)/loading.tsx so it covers the list only, and the detail route now answers a true 404.

### Phase 37 - favorites (verified live)
- 37.1 lib/actions/favorites.ts: toggle by session identity, never from the client. RLS on public.favorites is own-rows only (select/insert/delete where user_id = auth.uid()), confirmed from pg_policies, and an anonymous REST select on the table answers [] even though a row exists.
- 37.2 components/favorite-button.tsx: state comes from the server on every load; the press updates in place without navigating.
- 37.3 app/(public)/favorites/page.tsx: the buyer's saved listings as the same cards, unpublished ones filtered out, guest sent to /login.
- Verified with the buyer account in headless Chrome: the button read "احفظ ♡", one press turned it into "محفوظ ♥" with the URL unchanged, a full reload still showed "محفوظ ♥", /favorites listed the Cafe, and a second press took it back to "احفظ ♡" with /favorites showing the empty message.
- Verified the unpublished rule for real: with the Cafe favorited, its status was moved to pending and /favorites showed the empty message; the listing was then restored to approved with published_at set, and the protect_review_fields trigger was re-enabled after the restore. Note for later: that trigger blocks moving a listing to approved/rejected without an admin, but it does not block moving one back to pending.
- Guest /favorites answers 307 to /login.

### Phase 38 - purchase request (verified live, except the two emails)
- Schema change first, because the phase 27 table did not match what the request needs: added budget_egp, dropped NOT NULL from buyer_country, widened the status check to include rejected, and added a unique index on (business_id, buyer_id). lib/database.types.ts updated by hand to match.
- 38.1 lib/schemas/purchase-request.ts and lib/actions/purchase-request.ts. The listing is re-read as approved inside the action, a seller cannot request their own listing, and a duplicate hits the unique index whose 23505 is translated instead of thrown. phone maps to contact_phone.
- 38.2 app/(public)/businesses/[id]/request/page.tsx plus request-form.tsx, Arabic labels and messages.
- 38.5 app/(public)/requests/page.tsx, the buyer's own requests with Arabic status labels.
- Verified with the buyer account in headless Chrome: guest on the request page answers 307 to /login with next back to the request; a 6 character message was refused under the field itself; a proper message with budget 700,000 and a phone number rendered "الطلب اتبعت"; /requests listed the Cafe with "وصلنا"; sending again on the same listing rendered the duplicate message.
- Database after the run: exactly one row, status new, budget_egp 700000, contact_phone +201033036487, message 92 characters.
- RLS check with a second real account: signed in as the seller, /requests shows the empty state and no listing title.
- NOT VERIFIED: 38.3 and 38.4, the two emails. There is no mail provider configured (no BREVO_API_KEY, no ADMIN_EMAIL), so the sends are skipped and any throw is caught, which is why the request still saved. These stay open until an email provider exists.

### Phase 39 - admin dashboard (verified live)
- 39.1 app/(admin)/admin/page.tsx: four counters (pending, approved, new requests, users), each card a link to its page.
- 39.2 policy profiles_admin_update for admins, plus app/(admin)/admin/users/page.tsx. Promotion to admin still happens in SQL only, by design.
- 39.3 app/(admin)/admin/businesses/page.tsx: every listing with any status, Arabic status labels, each title linking to the review page.
- 39.4 app/(admin)/admin/requests/page.tsx, status-form.tsx and lib/actions/request-status.ts. buyer_id references auth.users, not profiles, so buyer names and emails are fetched in a second query instead of an embed.
- Verified signed in as the admin: the four numbers on /admin read 0 / 1 / 1 / 4 and match the database exactly; /admin/users lists 4 rows with admin, seller and buyer roles; /admin/businesses shows both the approved Cafe and the rejected Pharmacy with Arabic labels; /admin/requests shows the real request with the buyer's phone and the 700,000 budget; changing its status to contacted saved and the row then read "اتواصلنا".
- Verified the other direction: signed in as the buyer, /admin redirects to /dashboard, and /requests now reads "كلمناك" for that request.

### Phase 40 - errors and states (verified live)
- 40.1 app/error.tsx (Arabic, retry button, digest shown or "no-code") and app/not-found.tsx, which now offers the browse button as well as home.
- 40.2 the browse skeleton follows the card layout. It lives at app/(public)/businesses/(browse)/loading.tsx, not at businesses/loading.tsx, because a boundary at the segment root also wraps the detail page and would take its 404 away (see phase 36).
- 40.3 ActionState.fieldErrors widened to Record<string, string[] | undefined> and one components/form-message.tsx renders every action error or success; the purchase request form uses it.
- Verified in the browser: a deliberately throwing page (added for the test, then deleted and the app rebuilt) rendered the Arabic error screen with "حصلت مشكلة", the retry button and a digest code. A missing listing answers 404 with the browse button. The list and a real listing still answer 200 after the cleanup build.

### Phase 41 - tests (41.1 and 41.2 verified; 41.3 and 41.4 still open)
- 41.1 vitest installed with --legacy-peer-deps (vitest 5 wants @types/node 22+, the project pins 20) and vite installed explicitly for the same reason. vitest.config.ts aliases @ to the project root with process.cwd(), not __dirname, because the config loads as ESM.
- 41.2 tests/business-schema.test.ts (4 cases) and tests/valuation.test.ts (5 cases). npx vitest run: 2 files, 9 tests, all passed, in under a second.
- 41.4 .github/workflows/ci.yml written (lint, tsc, vitest on every push). NOT verified: it has not run on GitHub yet.
- 41.3 NOT DONE: the Playwright browser journey. Playwright and its Chromium are not installed. The same two journeys (a visitor browses and opens a listing, a visitor is sent to /login from /requests) have been exercised repeatedly through scripts/e2e.mjs in headless Chrome against the production build, but not as a Playwright spec.
- 41.3 done: @playwright/test installed with --legacy-peer-deps and chromium downloaded. playwright.config.ts plus e2e/browse.spec.ts (the browse-and-open-a-listing journey and the visitor-sent-to-login journey, with the Arabic heading). npx playwright test against the production build: 2 passed in 5.3s. package.json gained test (vitest run) and test:e2e (playwright test), and test-results/ and playwright-report/ are gitignored.

### Phase 42 - deployment (42.2, 42.3 verified; 42.1 and 42.5 open)
- 42.2 Vercel project safqa already had NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY and NEXT_PUBLIC_SITE_URL for Production. NEXT_PUBLIC_SITE_URL is https://safqa-woad.vercel.app, which is what the confirmation links need. ADMIN_EMAIL was added for Production as a secret. The Preview copy was not added: the CLI asked for a git branch interactively and there is no repo yet. BREVO_API_KEY, EMAIL_FROM and EMAIL_FROM_NAME are not set because there is no provider.
- First deploy failed at "npm install" (the vitest/vite peer conflict that needed --legacy-peer-deps locally). Fixed with a committed .npmrc holding legacy-peer-deps=true, and the redeploy succeeded.
- 42.3 Verified on the public domain, not locally: https://safqa-woad.vercel.app/ answers 200 with the Arabic brand, /businesses answers 200 with the real approved listing (Cafe in Maadi) rendered from the live database, /businesses/<cafe id> answers 200 with the full page, /login answers 200, and a made-up listing id answers a real 404.
- 42.4 Supabase Site URL was http://localhost:3000; it is now https://safqa-woad.vercel.app, set in the dashboard and read back through the management API, with both callbacks still in the redirect allow list (http://localhost:3000/auth/callback and https://safqa-woad.vercel.app/auth/callback). Confirmation and reset links from the app always pass an explicit redirectTo (the production build points it at https://safqa-woad.vercel.app/auth/callback, which is allowed), so the flows land on the right domain. Still to verify: a signup made from the public domain with a real inbox, which needs the hourly mail window.
- 42.1 NOT DONE: there is no GitHub repo and no git remote; the code lives in the local repo and in the bundle only. 42.5 skipped on purpose: a domain costs money.

### Phase 44 - one brand file and one footer (44.1 and 44.2 verified)
- 44.1 every page title now reads brand.nameAr instead of a hardcoded "صفقة" (the five metadata titles in requests, favorites, the request page, the browse page and the detail page). Verified by temporarily setting name to "Safqa Test" and nameAr to "صفقة تيست", rebuilding, and reading the tab titles and the header on the home page, the browse page, a real listing and the 404 page: all showed the test name, and no file other than lib/brand.ts was touched. Reverted, rebuilt, and the real brand is back everywhere.
- 44.2 the footer moved from the (public) layout into the root layout, so the credit line now renders on auth pages too (login, register, forgot password) and on 404, which it did not before. Verified by reading six URLs on the production build: every one carries "Made by Mohamed Hesham".

### Phase 43 - monitoring (43.1 verified, 43.2 partly, 43.3 blocked, 43.4 partly)
- 43.1 @vercel/analytics and @vercel/speed-insights are mounted in the root layout, deployed, and both switched on in the Vercel dashboard on the free Hobby plan (the enable dialog was checked to be on the "included in your plan" option, not the $20/month Pro one). Verified with real traffic: after three page views from a real browser on the live site, the Analytics panel read Visitors 1 and Page Views 3, and Speed Insights showed a Real Experience Score of 100 with events recorded.
- 43.2 Vercel runtime logs read from the CLI for the production deployment (entries from the last 30 minutes, no errors). Supabase logs (API / Postgres / Auth) are in the dashboard and were not opened in this run.
- 43.3 BLOCKED: a real pg_dump needs the database password, which is not on hand, and the free tier keeps no automatic backups. The data currently exists only in the live project plus whatever the API can read. This is the biggest real risk in the project and needs the user's database password or a paid plan.
- 43.4 the weekly checklist will be run in full once the email flow is verified; items 3-5 of it were exercised across phases 35-39 already.

### Notes from the first real screenshots of the live site (docs/shots)
- Captured with Playwright against https://safqa-woad.vercel.app: home, browse, a real listing, login, register and a 404. Inspected the browse and listing shots directly: the filter bar, the card with its photo, price, governorate and the valuation badge, and the listing page with its valuation note and figures all render in Arabic RTL.
- Two fixes from looking at them: the description and assets paragraphs now carry dir="auto" so English text inside an RTL page stops pushing its punctuation to the wrong end; and the seed listing had 0 revenue and 0 profit next to a "bargain" valuation, so it now carries 120,000 revenue, 35,000 profit and 6 employees. Both deployed and re-read on the live listing.
- Learning: the businesses_protect_review_fields trigger refuses any edit to an approved listing without an admin, not only status changes. That is the right behaviour for the product, and it means seed corrections need the trigger disabled for the single statement (and re-enabled straight after), which is what was done here.

### Phase 43.3 and 43.4 - backup and the weekly pass
- 43.3 A real backup now exists without needing the database password: /home/sandbox/backups/safqa-2026-12-08-schema.sql (13.5 KB: 6 tables with columns and defaults, 19 RLS policies, 8 indexes, 3 triggers, every public function, the enum types) and /home/sandbox/backups/safqa-2026-12-08-data.json (4.9 KB: every row of all six tables, including both listings, the request and the five profiles). The pair is outside the repository on purpose. It is not a pg_dump and does not include auth.users or storage objects; the auth users can be recreated and the storage files are still in their buckets.
- 43.4 Weekly pass run once and recorded here: the database is demonstrably live (every query in this run returned rows from all six tables, and the public site served them), the project status endpoint itself is not readable with the build token (missing project_admin_read permission), so the pause check has to be done in the dashboard. Vercel runtime logs for the production deployment show no errors, /businesses and a real purchase request were exercised in phases 35-38, analytics and speed insights are collecting (phase 43.1), and the backup above was taken today. The two email steps of the pass could not run because the free mailer is rate limited (2/hour) - see phase 29.

### Phase 45 - delivery assets
- Brand manual: docs/brand-manual.md (source) rendered to a two-page A4 PDF with the real colour codes from lib/brand.ts (#0B1F3A, #0F766E, #F7F8FA, #E2E8F0, #475569, #B45309, #B91C1C, #FFF7ED), the font stack, the tone rules (3 say / 3 don't say) and the image rules. Opened page 1 and read it: the colour table, swatches and the "ص" mark all render, no overflow.
- Posts: docs/posts.md, ten posts, each pairing one real screenshot from docs/shots with one line and one question.
- Presentation: docs/presentation.pdf, ten 16:9 slides (1280x720), Arabic RTL, sources on the market slide (empireflippers.com/business-listing-requirements, companyexit.net/blog/documents-to-sell-company). Read slides 1, 3 and 5 as rendered pages: slide 5's four screenshots were overflowing the page, so they are now fixed-height crops; the stale listing screenshot that still showed the pink placeholder photo was retaken against the live site (the real cafe photo loads at 1280x705).
- Ads: docs/ads/ad-16x9.mp4 and ad-9x16.mp4, 15.07s each, silent, four cards each. Idea video: docs/ads/idea-video-90s.mp4, 89.87s, 1920x1080, eight cards. Frames built as HTML in Chromium (Arabic shaping is correct), then ffmpeg per-card segments with 0.5s fades and a concat. Frames read back from the encoded videos: card 1 of the video and card 3 of both ads render the Arabic text and the real listing screenshot inside the frame.
- Still missing on purpose: voice-over and music (no recording was authorised), GitHub repo and CI (waiting on the user), custom domain (money).
- Shot cleanup after the photo fix: a pixel scan of docs/shots found four more screenshots still carrying the old pink placeholder (browse, listing, buyer-favorites, buyer-listing-saved; buyer-business copied from the fresh saved-listing shot). All retaken against the live site as guest and as the test buyer, rescanned at 0.0% pink, and buyer-favorites read back by eye: real cafe photo, the "لقطة" badge and 850,000 EGP.
- Duplicate footer found while retaking the post screenshots: the root layout already renders SiteFooter, and the (seller) and (admin) group layouts rendered it a second time, so every seller and admin page ended with the credit line twice. Removed it from both group layouts, built, deployed to production (safqa-151gqh3oe), and counted the live text: "Made by" appears once on the seller documents page, once on /admin/requests and once on /businesses.

### UI pass and phase 30 - the reset walkthrough, end to end (09 Dec, 06:23 EET)
- Header, home page and footer were rebuilt after the review flagged cramped navigation, a near-empty home page and the pink placeholder. The header is now sticky with a brand mark, spaced links and a sign-in / sell pair; the home page has a hero with the real featured listing, a trust strip, industry chips, how-it-works, a FAQ and a closing CTA; the footer carries the brand, tagline and links instead of one credit line. A `/dashboard` page was added, because the header linked to it and it did not exist - every signed-in visitor and every non-admin bounced off the admin pages hit a 404.
- Phase 30 is closed with an observed result. /forgot-password was submitted for the test seller at 06:23:03 and the Supabase recovery email arrived at 06:23:04, so the two-per-hour free mailer was not the blocker this time. The link was opened in the same browser that requested it, which is why it landed on /reset-password instead of the `/login?error=callback` the earlier attempt hit: the PKCE code_verifier cookie was there. The limitation for a user who asks on one device and opens the mail on another still stands. The new password was set, the page answered "الباسورد اتغير", and the resulting session was used to confirm the seller photo preview shows the real cafe photo - the pink placeholder is gone from every screen, public and seller-side.
- Still open, and honestly so: Brevo. The account exists but creating an API key or an SMTP key requires phone verification of the account, so BREVO_API_KEY, EMAIL_FROM and the seller/admin notification emails are unset and unverified. Auth mail keeps coming from Supabase's built-in free mailer.
