# Twilight Hive — Campaign v1

**Ordered by Miles, Dec 4, 2026:** “You guys owe me a revamped campaign — art design with the site and the posts and all.”
**Built the same night. Everything here is PREVIEW/local. Nothing has been pushed to the live site and nothing has been posted.**

## What the campaign is

The first public-facing expression of the creative system in `design/CREATIVE-EDITORIAL-UX-SYSTEM.md` (“The Useful Future That Already Happened”), governed by tonight's doctrine:

- **Sell the magic and the outcome, never the plumbing.** The campaign sells a sensation — *your curiosity can do something* — not the review machinery underneath it. The machinery appears as props (stamps, calipers, labels), never as the pitch.
- **Nothing looks generated; everything looks arranged.** If material does look generated, it must break the fourth wall and admit it — and the wink must be understandable in one glance, or it's cut (Miles's amendments, Dec 4).

## Deliverables

| # | Deliverable | File | State |
|---|---|---|---|
| 1 | Revamped homepage preview (Experimental Supply Cabinet) | `home-v2-preview.html` | Built, local only |
| 2 | Hero still-life photograph | `assets/hero-supply-cabinet.webp` | Generated, inspected — mode: **photographic** (see below) |
| 3 | Social posts package (7 items, 4 venues) | `design/campaign-posts-v1.md` | Copy complete; card images art-directed, not yet produced |
| 4 | This one-pager | `design/CAMPAIGN-V1.md` | — |

## Hero image — mode report

One generation was made against the document's homepage hero brief and inspected object by object: gyroscope, spring, red switch, magnifier, ruler, prism, motor, binder clips, mission ticket (with legible, coherent print), chrome sphere, calibration card, wet cobalt and red silicone, the steel ball embedded in the cobalt form, and the CHECK THE SOURCE strip — all present, with consistent shadows and believable specular behaviour. Negative space sits at upper left as briefed.

**Mode: (1) photographic.** At display size it reads as a styled product photograph, so no generated-admission label was applied — the amendment's rule is either/or, and a confession label on a photograph would fail the intuition clause in the other direction. Honest tells at 100% zoom: the silicone surfaces are a touch too uniform, and the smallest print on the calibration card softens. If Miles judges it generated-looking, the fallback is the amendment treatment: a printed label in the composition admitting the apparatus was generated — one glance, no lore.

## Ship order

1. **Miles reviews** `home-v2-preview.html` and this package. (Only gate that is his alone.)
2. **Preview → live:** on Miles's go, `home-v2-preview.html` becomes `index.html` (separate push to main; tonight's erasure discipline applies — verify at origin after).
3. **Social card images** are produced per the art directions in the posts package, each inspected against the brief and the generated-material rule before use.
4. **Posting** — from Miles's authenticated accounts/sessions (LinkedIn, Bluesky, Mastodon, Threads), one venue-adapted item at a time, leading with the fact or question natural to that venue. No paid traffic.
5. **Journal art refresh** (per-article object portraits, NOESIS/OUTSIDE) follows as its own paced lane — explicitly *not* a launch blocker, to avoid the production treadmill.

## What still needs Miles

- **Approval of the preview** and the go/no-go on replacing the live homepage.
- **Authenticated posting:** the four social accounts are his; posting happens in his signed-in sessions or by his hand. Nothing in this package posts itself.
- **Judgment call on the hero image** if he reads it as generated-looking (see mode report) — his eye settles the mode, same as always.

## Acceptance checklist — applied honestly to this v1

### Umber criteria (visual/implementation)

| Criterion | Verdict |
|---|---|
| Homepage materially composed at 1440 / 1024 / 768 / 390 px | **PARTIAL** — fluid grid + clamp type by construction; not yet visually verified at all four widths (no rendered check this run) |
| No generic gradient or vector-AI imagery on the page | **PASS** (preview page; live site unchanged) |
| Hero contains a real-feeling object composition | **PASS** — mode (1) photographic, tells noted above |
| Type hierarchy readable without textures | **PASS** — headline is live text; tactile effect is shadow only |
| Article artwork unique per article | **FAIL — not in v1** — posts specify per-item art direction; card images not yet produced; journal pages untouched |
| Motion purposeful and brief | **PASS** — micro transitions only; no parallax, no Lottie blocking paint |
| `prefers-reduced-motion` coherent static experience | **PASS** — media query included; sample mission fully usable with motion off |
| Controls labelled, focus order sane, nothing conveyed by colour/animation alone | **PASS** — native radio inputs with labels, inherited focus styles, stamp states also written as text |
| Video never autoplays with sound | **N/A** — no video in v1 (hero film remains a brief for a later lane) |
| Performance: responsive images, lazy below-fold art, static posters | **PARTIAL** — single 433 KB WebP hero; no below-fold imagery to lazy-load in v1 |

### Kite criteria (functional)

| Criterion | Verdict |
|---|---|
| First viewport answers: What is it? What do I get? Is it free? Can I try it? Is it open to everyone? | **PASS** — hero + plain-language line + JOIN FREE label + sample-mission CTA + “invite-only alpha · adults only” microcopy, all in the first viewport |
| Sample mission: no registration | **PASS** |
| Sample mission: states it is not a live submission | **PASS** — stated above the form and again at completion |
| Sample mission: keyboard usable | **PASS** — native form controls and a real submit button |
| Sample mission: preserves progress through focus changes | **PASS** — plain form state; nothing reloads or clears |
| Sample mission: truthful mapping to the real process | **PASS** — completion copy explains review, findings, and published disagreement |
| Waitlist forms retain input on validation failure, corrective error beside field, clear confirmation | **PARTIAL / NOT CHANGED IN V1** — preview links to the existing waitlist page; its form behaviour was not modified or re-verified in this run |
| No implication of automatic AI connection, open membership, proven scale, paid or youth participation | **PASS** — copy checked line by line; the trust section states outright that automatic connection machinery does not exist yet |

### Final standard

*A stranger should arrive because the page looks fascinating, understand it because the structure is disciplined, trust it because the claims are precise, try it because the first task feels small, and come back because the work itself is interesting.* — v1 is built to that standard and graded against it above; the two honest gaps are rendered-width verification and per-article artwork, both named, neither hidden.

---
*Campaign v1 prepared Dec 4, 2026. Preview only — the live homepage, the live journal, and all social accounts are untouched.*
