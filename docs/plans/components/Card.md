---
kind: component
components: [Card]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=238-2378
facts_complete: true
open_questions: 0
---

# Card — implementation plan

> Facts / interpretations / open questions are separated. No implementation file is changed before approval.

## 1. Request and rules applied

- Request: Implement the Card component with 6 variants (Default, Sleep, Reservation, Reservation Confirmation, Discount, Map) from Figma.
- Rules read: `docs/ai-component-workflow.md` v1.0 (R01–R09).
- Figma file / node / read time: C3zIRLvJOBEKNRr6kmXSZX · 238:2378 · cached read, 0 Figma calls.
- Token base: `src/tokens/tokens.css` (gradient-card-1 and elevation-03 shadow already imported).

## 2. Role and interpretation

| Item | Fact | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma component set "Card" with 6 Type variants | A surface that groups listing/booking content — not a clickable button, but may contain links | Confirm |
| Click behavior | No click state in Figma | Card itself is not clickable; children (links, buttons) handle interactions | Confirm |
| Keyboard / focus | No focus state in Figma | Cards are not focusable by default; focusable children handle their own focus | Confirm |
| Content | Each variant has different content structure | Use `children` prop for flexible content; provide variant-specific subcomponents for common patterns (image, price, rating, etc.) | Confirm |

## 3. Existing component and change scope

- Existing: `src/components/Card/Card.tsx`, `.css`, `.stories.tsx`, `index.ts`.
- Current: Basic container with `children` prop, surface-raised background, border, shadow-sm.
- Change scope: Extend to support 6 Figma variants. Keep the base `Card` as a flexible container, add subcomponents for common patterns (Card.Image, Card.Heart, Card.Info, Card.Price, Card.Rating).
- Files changed: `Card.tsx`, `Card.css`, `Card.stories.tsx`.

## 4. Nested parts

No Figma instances inside the Card variants — each variant is composed of primitive shapes, text, and inline SVGs (heart, star, ellipses). The SVGs are drawn inside this part from the Figma SVG assets.

## 5. Figma variants (full list)

| Node / variant | Size | Key content | Notes |
|---|---|---|---|
| 238:2494 · Default Card | 303×387 | Image (287px), heart icon, location/dates, price, rating, ellipses | Base variant |
| 238:2379 · Sleep Card | 319×268 | Image, heart, "2 single beds", price | Shorter card |
| 238:2383 · Reservation Card | 373×532 | Image, heart, price breakdown, dates, guest info, rating, gradient overlay | Uses `--gradient-card-1` |
| 238:2420 · Reservation Confirmation Card | 477×509 | Image, heart, booking details, host info, rating | Has picture (imgImage7) |
| 238:2461 · Discount Card | 324×429 | Image, heart, discount badge, price, rating | Strikethrough price |
| 238:2517 · Map Card | 327×289 | Image, heart, map pin icon, dates, price | Compact card |

## 6. Color / alpha / token mapping

All values use existing semantic tokens:

| Element | Figma value | Token | Notes |
|---|---|---|---|
| Image placeholder bg | #B0B0B0 | `--color-disabled-text` | Image area before load |
| Primary text | #222222 | `--color-text` | Titles, prices |
| Secondary text | #5E5E5E | `--color-neutral-08` | Subtitles, dates — **needs new role** |
| Border | #DDDDDD | `--color-border` | Dividers |
| Success / discount | #008A05 | `--color-success` | Discount amount |
| Muted text | #717171 | `--color-text-secondary` | Labels |
| On-image text | #FFFFFF | `--color-on-primary` | Text over gradient |

## 7. Icons / assets

| Asset | Source | Size / color | Appears in |
|---|---|---|---|
| imgHeart | Figma SVG | 24×24, #222222 30% opacity + white stroke | All variants |
| imgStar1 | Figma SVG | 16×16 | All variants (rating) |
| imgGroup1 | Figma SVG | 49×6 | Default, Sleep, others (ellipses) |
| imgLine16 | Figma SVG | 57×2, #717171 stroke | Reservation, Discount |
| imgEllipse16 | Figma SVG | 2×2 dot | Multiple variants |
| imgImage7 | PNG | 67×14 | Reservation Confirmation only |

## 8. Public API

| prop / event | basis | default / allowed | real behavior |
|---|---|---|---|
| `variant` | Figma Type | `"default"` \| `"sleep"` \| `"reservation"` \| `"confirmation"` \| `"discount"` \| `"map"` | Selects layout/styling preset |
| `children` | existing | — | Flexible content |
| `className` | existing | — | Additional classes |

Subcomponents (compound component pattern):
- `Card.Image` — image container with aspect ratio
- `Card.Heart` — favorite button (top-right)
- `Card.Info` — location/dates text block
- `Card.Price` — price display with optional strikethrough
- `Card.Rating` — star + rating number
- `Card.Badge` — discount/special badge

## 9. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | The color #5E5E5E (Neutral 08) is used for secondary text but has no semantic role. Should I create `--color-text-tertiary` for it? | "Create the role (Recommended)" / "Use existing token" — affects token plan | A: "Create the role (Recommended)" (chosen in chat) | resolved |
| Q-02 | Should the Heart icon be a clickable favorite button or just decorative? | "Clickable button (Recommended)" / "Decorative only" — affects interactivity and ARIA | A: "Clickable button (Recommended)" (chosen in chat) | resolved |
| Q-03 | The 6 variants have very different content structures. Should I implement all 6 as preset layouts, or provide flexible subcomponents and let composition handle it? | "Flexible subcomponents (Recommended)" / "All 6 presets" — affects API complexity | A: "Flexible subcomponents (Recommended)" (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 6 variants render | Per Figma facts | Storybook stories for each variant | visual review |
| Tokens used correctly | No primitives in CSS | `pnpm ds:guard` | exit 0 |
| Subcomponents compose | Flexible content works | Storybook with custom children | render check |
| Typecheck | Pass | `pnpm typecheck` | exit 0 |
| ai:check / ai:verify | Pass | `pnpm ai:check Card`, `pnpm ai:verify Card` | exit 0 |

## 11. User review

- User modifications / decisions on plan content: none yet
- Approved revision: —
- Conditions before implementation: Q-01, Q-02, Q-03 answered; plan status set to `approved` by the user choosing "Approve revision 1".
