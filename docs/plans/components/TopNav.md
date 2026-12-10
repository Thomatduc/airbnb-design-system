---
kind: component
component: TopNav
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=8-297
facts_complete: true
open_questions: 0
---

# TopNav — Implementation Plan

## 1. Request and rules

- Request: Build the TopNav component (T003) from the Figma Main Navigation node (8:297). Includes logo, centered search pill, "Become a Host" text, and profile menu button.
- Common rules read: `docs/ai-component-workflow.md` v1.0, work-card.md
- Spec read: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache: C3zIRLvJOBEKNRr6kmXSZX · 8:297 · 2026-12-10 · cached (within 10 min)
- Token baseline: `src/tokens/tokens.css` (25 colors, 19 non-color layout values)

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Full-width top navigation bar; Figma node 8:297 at 1440×81 | Horizontal bar with logo (left), search pill (center), login area (right) | Pending Q-01 (Logo) |
| Clickable areas | "Become a Host" text (8:194), search pill (27:9260), profile menu button (inner circle of 8:194) | Each is a real `<button>` with callback; Tab-navigable | Pending Q-02 (search behavior) |
| Click/selection behavior | No interaction data from Figma | Search pill: see Q-02. Profile button: opens a menu (callback only, no dropdown built here). "Become a Host": navigation callback | Pending Q-02 |
| Keyboard · focus scope | Three interactive elements | Tab order: search pill → "Become a Host" → profile button. Each gets `:focus-visible` ring | Proposed |
| Disabled behavior | Not in Figma | Not implemented (no Figma source) | — |

## 3. Existing components and change scope

- Same-role existing component: none (new part)
- Existing kit parts used for labels: Text (for text labels inside the nav)
- Reason for new component: no existing nav component matches this layout
- Files to create:
  - `src/components/TopNav/TopNav.tsx`
  - `src/components/TopNav/TopNav.css`
  - `src/components/TopNav/TopNav.stories.tsx`
  - `src/components/TopNav/index.ts`
- Impact on existing consumers: none (new component)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown | none confirmed | Type= Main Navigation (8:297) | none — rendered as `<img>` from the Figma PNG asset | confirmed |

- Text labels ("Anywhere", "Any week", "Add guests", "Become a Host") use the kit's Text styling (font tokens) but are rendered inline — no separate Text component import needed.
- Search icon (imgGroup2), globe icon (imgEllipse11/12/8), profile button (imgGroup3/6/5/Frame17/Ellipse8), and dividers (imgLine1/2) are drawn inside this part from Figma SVG assets.
- Inner layers "Drop down" (27:9260) and "Login" (8:194) are drawn inside this part's own code — they do not need Nested parts rows.

## 5. Figma states and sizes

| Figma node / combination | Read basis | Event or persistent state | Applied area | Differences from base | Icons | Code/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 8:297 · Type= Main Navigation · 1440×81 | facts file base variant | none (static display) | root container 100%×81px | — | imgLogo, imgGroup2, imgLine1, imgLine2, imgFrame17, imgGroup3, imgEllipse8, imgGroup5, imgGroup6, imgEllipse11, imgEllipse12, imgLine8 | ds-topnav | Yes |

- Only one variant in Figma (Type= Main Navigation). No other states to implement.
- Component width: 100% (Figma shows 1440px at desktop; component fills container).
- Component height: 81px (fixed from Figma).
- Focus ring: 2px solid var(--color-focus-ring) on each interactive element via `:focus-visible`.
- States not in Figma: hover, active, open, disabled — not implemented (no Figma source).

## 6. Color · alpha · token mapping

| Element / state | Figma value · alpha / variable ID | primitive | semantic / role | CSS value | Value·role match | Notes |
|---|---|---|---|---|---|---|
| Root background | #FFFFFF / Shade 01 | shade-01 | --color-bg | var(--color-bg) | ✓ | |
| Root bottom border | #DDDDDD / Neutral 03 | neutral-03 | --color-border | var(--color-border) | ✓ | |
| Search pill background | #FFFFFF / Shade 01 | shade-01 | --color-bg | var(--color-bg) | ✓ | |
| Search pill border | #EBEBEB / Neutral 02 | neutral-02 | — | var(--color-neutral-02) | ✓ value, no semantic | No semantic token for this border; using primitive directly |
| Search pill shadow | 0px 4px 2px rgba(0,0,0,0.04) | — | — | 0px 4px 2px rgba(0,0,0,0.04) | — | Custom; closest token --shadow-elevation-03 is much larger |
| "Anywhere" text | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | |
| "Any week" text | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | |
| "Add guests" text | #5E5E5E / Neutral 08 | neutral-08 | --color-text-tertiary | var(--color-text-tertiary) | ✓ | |
| Divider lines | #222222 (from SVG) | shade-02 | — | currentColor inherited | ✓ | SVG line elements |
| Search icon bg | #222222 (from SVG) | shade-02 | — | inline SVG | ✓ | Drawn from imgGroup2 |
| Menu button bg | #FFFFFF / Shade 01 | shade-01 | --color-bg | var(--color-bg) | ✓ | |
| Menu button border | #EBEBEB / Neutral 02 | neutral-02 | — | var(--color-neutral-02) | ✓ value, no semantic | Same as search pill border |
| "Become a Host" text | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | |
| Globe icon | #222222 (from SVG) | shade-02 | — | inline SVG | ✓ | Composed from imgEllipse11/12, imgLine8 |
| Profile icon | multicolor (from SVG) | — | — | inline SVG | ✓ | Composed from imgGroup3/6/5, imgFrame17, imgEllipse8 |

- #EBEBEB (= --color-neutral-02) is used for two borders (search pill, menu button). No dedicated semantic token exists; using the primitive directly.
- Component fill separated from parent background: root bg is --color-bg (white), matching Figma canvas.

## 7. Source icons and assets

| Asset / Figma node | Source URL | Size · color | Appears in | Confirmed |
|---|---|---|---|---|
| imgLogo | localhost:3845/.../...png | 102×32 | base | Yes (pending Q-01 for rendering approach) |
| imgLine1 | localhost:3845/.../...svg | 24×1 (vertical line, rotated 90°) | base — divider after "Anywhere" | Yes |
| imgLine2 | localhost:3845/.../...svg | 24×1 (vertical line, rotated 90°) | base — divider after "Any week" | Yes |
| imgGroup2 | localhost:3845/.../...svg | 32×32 (search icon) | base — inside search pill | Yes |
| imgFrame17 | localhost:3845/.../...svg | 14×8 (hamburger lines) | base — inside profile button | Yes |
| imgGroup3 | localhost:3845/.../...svg | 30×30 (profile circle outline) | base — inside profile button | Yes |
| imgEllipse8 | localhost:3845/.../...svg | 10×10 (notification dot) | base — inside profile button | Yes |
| imgGroup5 | localhost:3845/.../...svg | mask shape | base — mask for profile avatar | Yes |
| imgGroup6 | localhost:3845/.../...svg | masked image | base — profile avatar image | Yes |
| imgEllipse11 | localhost:3845/.../...svg | 16×16 (globe circle) | base — globe icon | Yes |
| imgEllipse12 | localhost:3845/.../...svg | 6×16 (globe meridian) | base — globe icon | Yes |
| imgLine8 | localhost:3845/.../...svg | 16×1 (globe equator) | base — globe icon | Yes |

- All SVGs will be downloaded from the Figma MCP localhost server and converted to inline JSX to preserve exact geometry, color, stroke, and rotation.
- The logo PNG will be referenced as an `<img>` src (path TBD based on Q-01 answer).

## 8. Public API

| Prop / event | Basis | Default · allowed | Real action | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| onSearchClick | Search pill is an interactive element in Figma | undefined · `() => void` | Calls callback when search pill is clicked | Enter/Space on focused button; no disabled state | Pending Q-02 |
| onProfileClick | Profile button is an interactive element | undefined · `() => void` | Calls callback when profile menu button is clicked | Enter/Space on focused button; no disabled state | Proposed |
| onHostClick | "Become a Host" is interactive text | undefined · `() => void` | Calls callback when "Become a Host" is clicked | Enter/Space on focused button; no disabled state | Proposed |
| className | Standard kit pattern | undefined · string | Appended to root class | — | — |

## 9. Q&A

| Q# | Open item and basis | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Logo (8:227) original component/set is unknown; Figma provides a PNG image asset. How should the logo be rendered? | (a) Use the Figma PNG image as an `<img>` element — fastest, matches the asset exactly. (b) Skip the logo for now and add it later — nav renders without logo. | Use the Figma PNG as `<img>` (chosen in chat) | resolved |
| Q-02 | The search pill shows filter labels ("Anywhere", "Any week", "Add guests") and a search icon. What happens when clicked? | (a) Button that calls onSearchClick — shows the search bar as a clickable element; no dropdown built here. (Recommended) (b) Visual only — no click handler, purely decorative. | Button that calls onSearchClick (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Default state and canvas bg | White bg, #DDDDDD bottom border, 81px height, all elements visible | `ai:verify` computed style + iframe review | |
| All elements at source dimensions | Logo 102×32, search pill matches Figma spacing, profile button 81×38 | DOM measurement vs Figma | |
| SVG icons match source | Geometry, color, rotation preserved | DOM + visual review | |
| Click callbacks | onSearchClick, onProfileClick, onHostClick fire | Storybook `play` with `fn()` assertions | |
| Tab / focus-visible | Tab cycles through search → host → profile; ring visible | Storybook `play` with `userEvent.tab()` | |
| Nested parts identity | N/A (Logo is `ask`; no confirmed nested kit parts) | — | — |
| Common rules | No type/token/regression errors | `pnpm ai:check TopNav`, `pnpm ai:verify TopNav`, `pnpm typecheck`, `pnpm ds:guard` | |

## 11. User review

- User decisions on plan content: pending Q-01, Q-02
- Approved revision: —
- Conditions before implementation: Q-01 (Logo), Q-02 (search behavior) resolved
