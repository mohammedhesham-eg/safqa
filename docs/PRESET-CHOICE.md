# shadcn preset: the open question from step 4.2

`npx shadcn@latest init` stopped on an interactive prompt:

```
? Which preset would you like to use?
❯ Nova - Lucide / Geist
  Vega
  Maia
  Lyra
  Mira
  Luma
  Sera
  Rhea
  Custom
```

Claude's own rule (set in the chat on 2026-12-08) is that I never pick this myself, so it is
still unanswered. Nothing was written to the project: no `components.json`, no `lib/utils.ts`,
no `components/`, and `package.json` is unchanged.

## What the presets actually change

A preset bundles a **style** (geometry, spacing, density) with a base colour and fonts. Style
does not set colours; those are a separate option. Sources: `https://ui.shadcn.com/docs/cli`
(official, for the CLI flags) and `https://shadcnpreview.com/guides/which-shadcn-style`
(third-party field guide, 2026-10-23, for the descriptions below).

| Style | Character | Density | Corners | Suited to |
| --- | --- | --- | --- | --- |
| Vega | Clean, neutral, familiar; the old New York look | Balanced | from radius option | general purpose, migrations |
| Nova | Vega tightened: less padding and margin | Moderately compact | from radius option | SaaS apps, admin screens |
| Maia | Rounded, generous spacing, friendly | Spacious | rounded | consumer apps, marketing |
| Lyra | Boxy, square, made for mono fonts | Balanced | square (zero radius) | developer tools, technical sites |
| Mira | Densest of the eight | Most compact | from radius option | dashboards, data-heavy tools |
| Luma | Fluid, soft, macOS-like, no blur | Spacious | rounded | polished consumer and productivity apps |
| Sera | Editorial: square corners, serif headings, tracked uppercase | Balanced | square | publications, portfolios, brands |
| Rhea | Luma's softness with tighter spacing | Compact | rounded | dense apps that still want polish |

Guidance from that guide: pick by how much information each screen shows. Data-heavy means
Mira, then Rhea or Nova if Mira feels stark. Marketing or consumer means Maia or Luma. Not sure
means Vega.

Relevant to Safqa: the interface is Arabic-first with a sans font (IBM Plex Sans Arabic), and the
core screens are business listings plus an admin review queue, so density and legibility of
Arabic text matter more than an editorial or terminal look. Sera's serif headings and Lyra's
mono pairing both cut against the brand font.

## The exact command, once the style is chosen

Official CLI facts: `-p, --preset [name]` takes the style name, and `-d/--defaults` is just
`--template=next --preset=nova`. So the run is:

```
npx shadcn@latest init --template next --base radix --preset <style> --css-variables --rtl --no-pointer --no-monorepo --yes
```

Everything else stays as Claude specified in step 4.2.
