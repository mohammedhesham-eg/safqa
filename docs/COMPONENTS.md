# Components the protocol actually uses

Counted from `merged-protocol-961dedbd.md` so step 4.3 does not have to guess or install the
whole registry. Import paths found in the protocol's code:

| Component | Imports in the protocol |
| --- | --- |
| button | 43 |
| input | 18 |
| label | 14 |
| skeleton | 5 |
| textarea | 5 |
| badge | 2 |
| card | 2 |
| alert-dialog | 1 |
| form | 1 |

Nothing else appears under `@/components/ui/`. Tags used but not imported from there
(`SiteHeader`, `SiteFooter`, `EmptyState`, `BusinessCard`, `ProfileForm`, `ValuationBadge`, …)
are the project's own components, built in later phases.

One command covers the whole list:

```
npx shadcn@latest add button input label card form textarea badge skeleton alert-dialog --yes
```

`form` pulls in `react-hook-form`, `zod` and the resolver, which the protocol's forms need
(`FormField`, `FormItem`, `FormMessage` all appear in it).
