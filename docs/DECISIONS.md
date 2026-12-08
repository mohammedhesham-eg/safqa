# Safqa — decisions taken so far (with who decided)

| # | Decision | Who | Why |
|---|---|---|---|
| 1 | The product is a business-for-sale marketplace: an Egyptian owner sells the business itself (cafe, pharmacy, shop, small company) to a buyer anywhere. No catalogue, no quantity, no per-item price. | user, via main | Settled the ambiguity in the protocol's title |
| 2 | Content stays in the seller's language; the interface is bilingual (Arabic/English) with a toggle. | agent, confirmed by Claude's table | Buyers abroad need English, sellers are Egyptian |
| 3 | Prices in EGP only, no currency conversion. | Claude's default, accepted | No FX source in a free build |
| 4 | Editing a published listing sends it back to review, so the valuation never sits on changed data. | Claude's default, accepted | Keeps the review honest |
| 5 | Seller contact is never shown to buyers; the platform mediates, contact happens through the admin. | Claude's default, accepted | Matches "no direct deal off-platform" and the brief |
| 6 | Reviewer shown on the listing as "فريق مراجعة Safqa" until a named person exists. | agent | Claude asked for a name; none exists yet |
| 7 | Valuation badge has exactly three values: غالي / سعر عادل / لقطة, each with a one-line reason from the admin. | agent | Protocol rule 25 |
| 8 | An unregistered business can list only with at least one official document (commercial register or tax card); otherwise it stays draft. | agent | Protects the trust promise |
| 9 | Email provider is Brevo with a verified sender address, not Resend. | main, corrected by Claude | No domain, and the protocol's own note (phase 28) says Brevo with a verified sender is the only free path that reaches strangers without one. Not a deviation from rule 26: rule 26 only requires that emails actually arrive, and delivery gets tested to two different addresses in the email phase, stopping if it does not work |
| 11 | ~~Email provider: Mailjet, free plan, Gmail sender.~~ Superseded 2026-12-08 13:04 by the user's decision to finish Brevo with his own address (row 9 stands). | agent, researched, then reversed by the user | Mailjet was picked because it asks for no postal address, but the user rejected the Gmail-sender workaround ("مش عايزين حل مؤقت") and then chose to give his own address on Brevo instead. Mailjet and the domain track are on hold, not deleted. |
| 10 | Brand direction 1 ("التحقق" — ص with a check-mark tail), borrowing warmth from direction 2 in imagery and the numbers-first treatment from direction 3 on the business page. | agent, in the user's absence | Trust in a foreign buyer is the core problem; flagged to main as a taste call |

## Claude free-tier limit (log)
- 2026-12-08 12:20 EET: window spent, resumed 17:20.
- 2026-12-08 17:26: the phase 4.1 output was posted in the chat, but Claude's reply never loaded: the app says "You are out of free messages until 10:20 PM". The message is in the chat unanswered, so at 22:20 it only needs a nudge, not a resend of the output.
- 2026-12-08 22:20: window opened. Claude had answered the 17:26 message with the phase 4.2 command: `npx shadcn@latest init --template next --base radix --css-variables --rtl --no-pointer --no-monorepo --yes` (base radix chosen because the protocol code uses asChild). It ran and stopped on an interactive preset prompt (Nova - Lucide / Geist, Vega, Maia, Lyra, Mira, Luma, Sera, Rhea, Custom); Claude's rule is not to pick it ourselves. The question was sent at 22:22 and the reply was cut by the limit: out of free messages until 2026-12-09 03:20. So one window produced one message and no completed step.
- Free tier is locked to Sonnet 5.5; other models are Pro-only. At one exchange per five-hour window, 28 phases take weeks. Reported to main with the options (Pro $20/mo, keep grinding, or change builder).
- Plan around five-hour windows and set a wake for the reset instead of polling.

## Environment facts given to Claude
- Linux + bash, Node 22 (the protocol assumes Windows/PowerShell).
- Supabase free project: `safqa-eu`, ref `ulpgwgfpgkilsaizarym`, region West EU (Ireland). The earlier Americas project `safqa`, ref `ysyrajbuxstacmtdzkle`, is empty and unused; it exists only because the create form rejected a duplicate project name, and it should be deleted when the dashboard cooperates.
- Brevo free tier, verified sender, no domain. Supabase auth SMTP is limited to ~30 mails/hour, Brevo to 300/day.
- Sellers in Egypt only (country fixed to EG, 27 governorates); buyers from any country.

## Accounts (all free tiers, user's email mhmdhesham724@gmail.com, no card anywhere)
- Supabase: created, project `safqa-eu` ref `ulpgwgfpgkilsaizarym` (West EU Ireland, FREE). Login and DB password in the vault.
- Vercel: created 2026-12-08 via email code, Hobby plan (free, no trial), team `safqa` slug `safqa5`. Sign-in is by email code, so the session lives in the browser profile rather than the vault.
- Vercel CLI runs in this environment: `npx vercel@latest --version` returns 68.7.0. So the deploy does not have to go through GitHub; once a token is created on vercel.com/account/tokens (the account already holds one older token whose value was never saved) the CLI can deploy a local folder directly. This is the fallback for phase 18 while GitHub signup stays blocked.
- GitHub: not created yet. The signup page returns a DataDome "Access is temporarily restricted" page on this browser config; retry on another config later, or deploy without GitHub (Vercel CLI uploads a local folder).
- Brevo: **done 2026-12-08 13:08** — account created, email verified, organization address submitted, Free plan active, sender `Safqa <mhmdhesham724@gmail.com>` shows Verified. No card anywhere.
  - Address entered (the user's own words: work housing in Cairo next to El Demerdash): `Next to El Demerdash Hospital (Ain Shams University Hospitals), Abbassia` / postal code `11517` / `Cairo` / `Egypt`.
  - Postal code provenance: Egypt Post's own finder is unusable right now — the iframe on `egyptpost.gov.eg/ar-eg/home/eservices/find-postal-code/` renders empty and `mgeoportal.egyptpost.org` returns a "temporarily down" page. `11517` comes from the Cairo post-office directory (office العباسية, 5 Selim Abdo St, Abdo Pasha Square) and is confirmed by two independent post-office directories (codemasr.com and egyxa.com both list Abbassia = 11517). Wikipedia's 11252 for the hospital appears in no office directory and was not used.
  - Free plan limits confirmed on the plan page: 300 emails/day (300/300 left), single user, and a "Sent with Brevo" footer that only the $12/month Starter plan removes. Free plan does not remove the footer.
  - **Blocked 2026-12-08 13:10: Brevo cannot send, and cannot even give us SMTP credentials.** Checked in our own account: the "Add a phone number" modal offers exactly two methods, text message and voice call, so there is no non-SMS route, and both need the user to relay digits. Sensitive actions (generating an SMTP key) first send an email code, which I read from his Gmail and entered successfully, and then still demand the phone step. The user has said he will not relay SMS or WhatsApp codes, so Brevo sending is parked. Account, address, free plan and verified sender stay as they are in case he ever changes his mind.
  - Bridge for auth mail: Supabase's built-in email provider. Official limit (supabase.com/docs/guides/auth/rate-limits): 2 emails per hour, raisable only with custom SMTP or a Send Email hook. It covers signup confirmation, magic links and password reset only, not arbitrary notifications.
  - Next real option if 2/hour is not enough: Mailjet, already created, 6,000/month, no postal address, no phone step so far. Its last step is business verification wanting a privacy-policy URL, which the first Vercel deploy provides. Caveat: its sender is a freemail address, the workaround the user objected to.
  - Sender warnings shown, not blockers: freemail domain not recommended, and DKIM/DMARC compliance flagged for Google/Yahoo/Microsoft sender rules. Only a domain fixes those; the domain track is on hold.
- Mailjet: account created 2026-12-08 on his email, free plan (6,000/month, 200/day), email verified. No postal address asked. On hold at main's instruction while Brevo is finished; do not delete it.
- Research on the alternatives (SendGrid, Resend, MailerSend, SMTP2GO, Elastic Email, Supabase built-in) is in the report to main: only Mailjet and SMTP2GO avoid a postal address; SMTP2GO needs an SMS code to his phone.

## Email domain (on hold, researched 2026-12-08)
The user first refused a postal address and refused the Gmail-sender workaround, asking for a real domain; two routes were researched and reported to main. At 13:04 he changed course and said to use his own address on Brevo, so this track is held, not abandoned: it becomes live again only if Brevo's footer address proves unacceptable in practice.
- Free: free domain from DigitalPlat (.dpdns.org / .us.kg, supports custom nameservers) or eu.org (manual approval, slow), plus Cloudflare free DNS, plus Mailjet domain validation by TXT record. No card and no postal address. Blocked in practice by DigitalPlat needing a GitHub account, and GitHub signup is blocked from this environment.
- Paid: about $11.81/year for a .com at Porkbun, paid by the client's card or an Egyptian prepaid card in his name. Cloudflare DNS free, and Resend (3,000/month, 100/day, no address) becomes usable once we own a domain.
- Do not buy anything and do not sign up for anything paid until the user decides.

## Phase 24 notes
- Font: IBM Plex Sans Arabic (locked in brand direction 1), not the protocol's Cairo. Same mechanism (`next/font/google` + `--font-*` variable), brand consistency wins.
- Brand palette mapped onto shadcn tokens in `:root` (primary #0F766E, foreground #0B1F3A, border #E2E8F0, destructive #B91C1C, accent/warning #B45309). Extra tokens `--color-ink/surface/warning/warm` available as utilities.
- RTL gotcha: Latin sentences inside an RTL page put the trailing period on the left. Any English-only block needs `dir="ltr"`.
- `app/design/page.tsx` is internal and must be deleted before the public deploy.

## Phase 27 notes
- DDL runs through the Supabase Management API (`POST /v1/projects/<ref>/database/query`) with a project-scoped, 7-day access token, not by hand in the SQL Editor. Same SQL as the protocol, applied verbatim.
- Tables created that way do not get the default role grants the SQL Editor applies, so `grant all on all tables/routines/sequences in schema public to anon, authenticated, service_role` plus the matching `alter default privileges` was added once. Without it the REST API answers 42501 instead of applying RLS. RLS still gates every row.
- The self-approval guard (`protect_review_fields`) can only be tested with a real signed-in seller, so that check waits for the auth phase.

## 2026-12-08 - no spending at all (user decision)
The user's words: "مش هدفع". No domain, no paid email provider, no paid plan of any kind. Consequences, accepted on purpose:
- The site stays on the free Vercel URL (https://safqa-woad.vercel.app).
- Seller approve/reject emails and the admin purchase-request email stay unverified and are not treated as a delivery blocker, because the state is visible in the seller's own dashboard and in /admin/requests. The send path exists and is wrapped so a missing provider can never break a database change.
- Auth emails come from Supabase's built-in free mailer: 2 per hour per project, no custom sender.
- The GitHub repository is pending the user's answer and nothing is blocked on it.
- Free tier keeps no automatic database backups, so the weekly manual backup in docs/LOG.md is the only safety net.
