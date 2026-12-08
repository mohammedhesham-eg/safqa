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
| 10 | Brand direction 1 ("التحقق" — ص with a check-mark tail), borrowing warmth from direction 2 in imagery and the numbers-first treatment from direction 3 on the business page. | agent, in the user's absence | Trust in a foreign buyer is the core problem; flagged to main as a taste call |

## Environment facts given to Claude
- Linux + bash, Node 22 (the protocol assumes Windows/PowerShell).
- Supabase free project: `safqa-eu`, ref `ulpgwgfpgkilsaizarym`, region West EU (Ireland). The earlier Americas project `safqa`, ref `ysyrajbuxstacmtdzkle`, is empty and unused; it exists only because the create form rejected a duplicate project name, and it should be deleted when the dashboard cooperates.
- Brevo free tier, verified sender, no domain. Supabase auth SMTP is limited to ~30 mails/hour, Brevo to 300/day.
- Sellers in Egypt only (country fixed to EG, 27 governorates); buyers from any country.

## Accounts (all free tiers, user's email mhmdhesham724@gmail.com, no card anywhere)
- Supabase: created, project `safqa-eu` ref `ulpgwgfpgkilsaizarym` (West EU Ireland, FREE). Login and DB password in the vault.
- Vercel: created 2026-12-08 via email code, Hobby plan (free, no trial), team `safqa` slug `safqa5`. Sign-in is by email code, so the session lives in the browser profile rather than the vault.
- GitHub: not created yet. The signup page returns a DataDome "Access is temporarily restricted" page on this browser config; retry on another config later, or deploy without GitHub (Vercel CLI uploads a local folder).
- Brevo: not created yet.
