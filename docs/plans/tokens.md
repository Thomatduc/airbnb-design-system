---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=238-2378
palette_hash: 367c13a8b8c3ced37446d6e089fe4cfc966899c44d114b8e69eb4289bf989d2c
content_hash: ed1c14bed47bc7166c9631e39a9554b89ff9a499b3955c74cb48b87eaee1cb49
open_questions: 0
---
# Color role plan

Student Figma file / node / read time: MBKOnWUG6NmqPLrjppMr7u · 238:2153 (primary button set) + 245:3518 (color palette) · cached read, 0 Figma calls on the last import.
Reasoning for role choices and the student's deciding question: the Button variants need semantic roles (bg, text, primary, on-primary, focus ring, focus border, disabled bg, disabled text). The recommended mapping uses the primitives imported from the Airbnb palette: Shade 01 for surfaces/on-primary, Shade 02 for text and focus ring, Primary 01/02 for primary action, Neutrals 03/04/06 for borders/disabled states.

Figma-declared semantic roles are not reassigned.
Primitive names and values come from the student token calculation. Using the same primitive for multiple roles is allowed with a reason per role.
The node column uses the imported Figma node number (e.g. 245:3518), not a variable id.
Mappings without a same-name Figma semantic declaration are AI proposals. The first draft keeps `open_questions: 1`. The recommended table was shown in chat and the student chose "Use these roles" in one `ask_user_question` call.

<!-- token-mappings:start -->
| role | student primitive | imported Figma node | primitive value | reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | page / surface background — Figma "Shade 01" is the white canvas |
| surface | shade-01 | 245:3518 | #FFFFFF | raised surface on the white canvas |
| surface-raised | neutral-01 | 245:3518 | #F7F7F7 | slightly off-white elevated surface |
| border | neutral-03 | 245:3518 | #DDDDDD | default divider / border |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | stronger border for outline buttons |
| text | shade-02 | 245:3518 | #222222 | primary text — Figma "Shade 02" |
| text-secondary | neutral-07 | 245:3518 | #717171 | secondary / muted text |
| text-disabled | neutral-06 | 245:3518 | #B0B0B0 | disabled label color |
| primary | primary-01 | 245:3518 | #F6475F | primary action base (solid fallback; primary buttons use the gradient tokens) |
| primary-hover | primary-02 | 245:3518 | #FF385C | primary hover (solid fallback; primary buttons use gradient-primary-buttons-1/2) |
| primary-active | primary-02 | 245:3518 | #FF385C | primary pressed (solid fallback; primary buttons use gradient-primary-buttons-3/4) |
| on-primary | shade-01 | 245:3518 | #FFFFFF | text/icon on primary — Figma base variant shows white label |
| danger | error-02 | 245:3518 | #C13515 | destructive action — Figma "Error 02" |
| success | discounts | 245:3518 | #008A05 | success / positive — Figma "Discounts" green |
| warning | accent-02 | 245:3518 | #D03660 | warning — closest Figma accent |
| info | link | 245:3518 | #004CC4 | informational — Figma "Link" blue |
| focus-ring | shade-02 | 245:3518 | #222222 | focus outer ring — Figma focus state root bg #222222 |
| focus-border | neutral-04 | 245:3518 | #D3D3D3 | focus inner border — Figma focus state Button border #D3D3D3 |
| disabled-bg | neutral-03 | 245:3518 | #DDDDDD | disabled / loading bg — Figma disabled state bg #DDDDDD |
| disabled-text | neutral-06 | 245:3518 | #B0B0B0 | disabled label — same as text-disabled |
| text-tertiary | neutral-08 | 238:2378 | #5E5E5E | tertiary text (subtitles, dates) — Card variant uses Neutral 08 |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 14.85:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.56:1 | pass |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.17:1 | disabled (exempt) |
| text-disabled | surface-raised | 2.02:1 | disabled (exempt) |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.48:1 | pass |
| text-tertiary | surface-raised | 6.05:1 | pass |
| on-primary | primary | 3.51:1 | warning |
| on-primary | primary-hover | 3.52:1 | warning |
| on-primary | primary-active | 3.52:1 | warning |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 4.80:1 | pass |
| warning | surface | 4.80:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Use the recommended role mapping? → A: "Use these roles (Recommended)" (chosen in chat).
- `pnpm ds:apply-token-plan --prepare` computes the contrast table and hashes; it does not approve.
- After prepare, the AI summarizes role→color in chat and asks "Approve revision 1" / "Change something". Only after the student chooses approval does the AI set `status: approved` and run `pnpm ds:apply-token-plan` to apply.
