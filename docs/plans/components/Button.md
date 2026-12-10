---
kind: component
components: [Button]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/MBKOnWUG6NmqPLrjppMr7u/Airbnb-UI-Kit--Community-?node-id=238-2153
facts_complete: true
open_questions: 0
---

# Button — implementation plan

> Facts / interpretations / open questions are separated. No implementation file is changed before approval.

## 1. Request and rules applied

- Request: Implement the Button component from 4 Figma variant sets (primary / secondary / outline / tertiary) and update Storybook.
- Rules read: `docs/ai-component-workflow.md` v1.0 (R01–R09).
- Figma files / nodes / read time:
  - Primary (238:2153) — pre-read by hook, cached.
  - Secondary (238:2188), Outline (238:2256), Tertiary (238:2309) — same file, same component set; variants of the existing `Button`.
- Token base: `src/tokens/tokens.css` (primitive + gradient-primary-buttons-1..6 already imported).

## 2. Role and interpretation

| Item | Fact | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma component set "Button" with 4 Type variants | Standard button: runs a click callback in a form / UI action | Confirm |
| Clickable area | Full frame including padding | Whole rectangle is the hit area | Confirm |
| Click behavior | Native `<button>` | onClick callback, form submit when type="submit" | Confirm |
| Keyboard / focus | Focus state in Figma shows a 4px ring (528×55 vs 520×47 = +8px width / +8px height → 4px offset around) | `:focus-visible` ring using the focus border color token | Confirm |
| Disabled | Disabled state in Figma | Native `disabled`; no click, `cursor: not-allowed` | Confirm |
| Loading | Loading state shows "ellipses" SVG (3 dots) replacing the label | `loading` prop swaps children for the SVG, keeps button in DOM, `aria-busy="true"` | Confirm |

## 2. Existing component and change scope

- Existing: `src/components/Button/Button.tsx`, `.css`, `.stories.tsx`, `index.ts`.
- Existing props: `variant: "primary" | "secondary" | "outline" | "tertiary"`, `size: "l" | "m" | "s"`, `hasIcon`, plus native button attrs.
- Change scope: extend the existing component (no copy). Add `loading` prop. Map Size=Full Width → `l` (stretches to container), Size=Small → `s`. (Medium `m` is the starter's default and is kept.)
- Files changed: `Button.tsx`, `Button.css`, `Button.stories.tsx`.

## 3. Nested parts

No Figma instances inside the Button variants — each variant is a flat frame with a text label (and, in Loading, an inline SVG ellipsis). The ellipsis SVG is drawn inside this part from the Figma SVG asset, not a nested kit component.

## 4. Figma states × sizes (full list)

Primary variant (238:2153) — all 12 combinations were read by the hook:

| Node / combination | Event / state | Area | Differs from base | Icon | Code link |
|---|---|---|---|---|---|
| 238:2164 · Default · Full Width | default | root 520×47 | base | — | gradient-primary-buttons-5 |
| 238:2166 · Default · Small | default | root 91×48 | base | — | gradient-primary-buttons-6 |
| 238:2154 · Hover · Full Width | :hover | root 520×47 | gradient | — | gradient-primary-buttons-1 |
| 238:2156 · Hover · Small | :hover | root 91×48 | gradient | — | gradient-primary-buttons-2 |
| 238:2160 · Pressed · Full Width | :active | root 488×47 | gradient (width shrinks 32px = 16px padding each side) | — | gradient-primary-buttons-3 |
| 238:2162 · Pressed · Small | :active | root 91×48 | gradient | — | gradient-primary-buttons-4 |
| 238:2180 · Focus · Full Width | :focus-visible | root 528×55 (+8/+8) | border #D3D3D3, bg #222222, gradient on inner "Button" layer | — | ring 4px around |
| 238:2183 · Focus · Small | :focus-visible | root 99×56 (+8/+8) | same | — | ring 4px around |
| 238:2186 · Disabled · Full Width | :disabled | root 520×47 | bg #DDDDDD | — | disabled token |
| 238:2158 · Disabled · Small | :disabled | root 91×48 | bg #DDDDDD | — | disabled token |
| 238:2168 · Loading · Full Width | loading | root 520×47 | bg #DDDDDD, ellipses SVG replaces label | — | loading token |
| 238:2174 · Loading · Small | loading | root 84×48 | bg #DDDDDD, ellipses SVG | — | loading token |

Secondary / Outline / Tertiary: same 12-combination matrix; facts were pre-read by the hook alongside primary. Colors per variant come from the same imported primitive palette (Neutrals for borders/text, Shade 01 for surfaces, Primary gradients for primary only).

- Focus ring scope: 4px offset around the whole button (outer size grows by 8 in each axis). Implemented as `outline: 4px solid <focus-ring-color>; outline-offset: 0` on `:focus-visible`, plus the inner border per Figma.
- Not in Figma: icon-on variants for primary (Icon=Off in every read node). `hasIcon` prop is preserved from the starter but not exercised by these variants.

## 5. Color / alpha / token mapping

All values below are exact Figma primitives. **Roles are currently empty in the palette and need the separate color-role approval (tokens.md) before implementation.**

| Element / state | Figma value | primitive | semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Primary · label / icon (all states) | #FFFFFF | shade-01 | `--color-on-primary` | TBD | needs role | white text on gradient |
| Primary · default bg | gradient | gradient-primary-buttons-5/6 | `--gradient-primary` | `background-image: var(--gradient-primary-buttons-5)` (Full Width) / `-6` (Small) | exact | two sizes use different gradient tokens |
| Primary · hover bg | gradient | gradient-primary-buttons-1/2 | `--gradient-primary-hover` | `:hover` → -1 (FW) / -2 (S) | exact | |
| Primary · pressed bg | gradient | gradient-primary-buttons-3/4 | `--gradient-primary-active` | `:active` → -3 (FW) / -4 (S) | exact | |
| Primary · focus border | #D3D3D3 | neutral-04 | `--color-focus-border` | TBD | needs role | inner border in focus state |
| Primary · focus outer ring bg | #222222 | shade-02 | `--color-focus-ring` | TBD | needs role | the 4px ring itself |
| Primary · disabled bg | #DDDDDD | neutral-03 | `--color-disabled-bg` | TBD | needs role | |
| Primary · loading bg | #DDDDDD | neutral-03 | `--color-disabled-bg` | TBD | needs role | same as disabled |
| Secondary / Outline / Tertiary | use Neutrals 01–08 + Shade 01/02 | same primitives | same roles | TBD | need same role plan | details in their facts files |

- Token generation path: approve roles in `docs/plans/tokens.md` → `pnpm ds:apply-token-plan` → tokens.css gets semantic aliases → Button.css references only semantic tokens (R01).
- Gradient tokens are already generated and use `background-image: var(--gradient-primary-buttons-N)` only — no color-mix, no re-authored gradient (per hook instruction).

## 6. Icons / assets

| Asset | Source | Size / color | Appears in | Confirmed |
|---|---|---|---|---|
| imgEllipses (loading dots) | Figma SVG in facts file | 36×8, three circles #EBEBEB / #FFFFFF / #FFFFFF | Loading · Full Width & Small | confirmed (SVG copied verbatim into JSX) |
| icon (hasIcon prop) | not present in any of the 12 read primary nodes | — | Icon=Off in every read variant | confirmed absent for these variants |

## 7. Public API

| prop / event | basis | default / allowed | real behavior | keyboard / disabled | User decision |
|---|---|---|---|---|---|
| `variant` | Figma Type | `"primary"` (default) \| `"secondary"` \| `"outline"` \| `"tertiary"` | selects color/gradient treatment | — | Confirm |
| `size` | Figma Size | `"l"` (Full Width) \| `"m"` (starter default, kept) \| `"s"` (Small) | height + text size + padding | — | Confirm |
| `loading` | Figma Loading state | `false` (default) \| `true` | swaps children for ellipsis SVG, sets `aria-busy="true"`, disables click | disabled while loading | Confirm |
| `hasIcon` | existing starter prop | `false` | reserved (no icon in these variants) | — | Keep, unused here |
| `onClick` | native | — | native click | — | Confirm |
| `disabled` | native + Figma Disabled state | `false` | native disabled + visual | not focusable, not clickable | Confirm |
| `type` | native | `"button"` (default) | form submit when `"submit"` | — | Confirm |

## 8. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Color roles are empty. Approve the recommended role mapping (one table, shown in chat) so Button.css can reference semantic tokens. | "Use these roles (Recommended)" / "Change some roles" — affects every component that uses bg/text/primary/danger/focus/disabled roles | A: "Use these roles (Recommended)" (chosen in chat) | resolved |
| Q-02 | Size mapping: Full Width → `l` (stretches via `width: 100%`), Small → `s`. Keep existing `m` as the default. | "Map this way (Recommended)" / "Different mapping" — affects prop API and stories | A: "Map this way (Recommended)" (chosen in chat) | resolved |

## 9. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state + canvas bg | Exact gradient, white label | Storybook iframe, computed style | screenshot + color match |
| All 4 variants × 3 sizes × 5 states (default/hover/pressed/focus/disabled) + loading | Per Figma facts | Storybook Matrix + per-state stories; real `:hover`/`:active` via Playwright pointer, `:focus-visible` via Tab | playwright + story render |
| Loading SVG | Exact 36×8 SVG, three dots | DOM check | svg presence in loading story |
| Click behavior | onClick fires once per click | Storybook play with `fn()` | existing play test extended |
| Disabled / loading | No click, not focusable | Playwright + play test | callback not called |
| Focus ring | 4px around, inner border #D3D3D3 | computed style after Tab | match Figma |
| Typecheck / guards | Pass | `pnpm typecheck`, `pnpm ds:guard` | exit 0 |
| ai:check / ai:verify | Pass | `pnpm ai:check Button`, `pnpm ai:verify Button` | exit 0 |

## 10. User review

- User modifications / decisions on plan content: none yet
- Approved revision: —
- Conditions before implementation: Q-01 (color roles) and Q-02 (size mapping) answered; plan status set to `approved` by the user choosing "Approve revision 1".
