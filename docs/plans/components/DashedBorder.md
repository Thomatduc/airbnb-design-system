---
kind: component
component: DashedBorder
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=239-3210
facts_complete: true
open_questions: 0
---

# DashedBorder — implementation plan

> Facts / interpretations / open questions are separated. No implementation file is changed before approval.

## 1. Request and rules applied

- Request: Build a dashed border component based on Figma node 239:3210.
- Rules read: `docs/ai-component-workflow.md` v1.0 (R01–R09).
- Figma file / node / read time: C3zIRLvJOBEKNRr6kmXSZX · 239:3210 · cached read.
- Token base: `src/tokens/tokens.css`.

## 2. Role and interpretation

| Item | Fact | AI interpretation | User decision |
|---|---|---|---|
| Part role | Dashed border rectangle with rounded corners | A decorative container that wraps content with a dashed border | Confirm |
| Click behavior | No click state in Figma | Not interactive — purely visual | Confirm |
| Color | #9747FF (purple) | Not in the imported palette — needs a new token or use as-is | See Q-01 |

## 3. Existing component and change scope

- No existing component — this is new.
- Files to create: `src/components/DashedBorder/DashedBorder.tsx`, `.css`, `.stories.tsx`, `index.ts`.

## 4. Figma facts

| Node | Size | Style |
|---|---|---|
| 239:3210 | fills parent | border: 1px dashed #9747FF, border-radius: 8px, overflow: hidden |

## 5. Color / token mapping

| Element | Figma value | Token | Notes |
|---|---|---|---|
| Border | #9747FF | **needs decision** | Not in imported palette — see Q-01 |

## 6. Public API

| prop | type | default | description |
|---|---|---|---|
| `children` | ReactNode | — | Content to wrap |
| `className` | string | — | Additional classes |
| `borderColor` | string | `#9747FF` | Override border color |
| `borderRadius` | string | `8px` | Override border radius |

## 7. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | The color #9747FF is not in the imported Airbnb palette. How should I handle it? | "Use as-is (Recommended)" / "Add to palette" / "Use a different color" — affects token usage | A: "Use as-is (Recommended)" (chosen in chat) | resolved |

## 8. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Renders with dashed border | Purple dashed border, rounded corners | Storybook visual check | screenshot |
| Wraps children | Content appears inside border | Storybook story | render check |
| Typecheck | Pass | `pnpm typecheck` | exit 0 |

## 9. User review

- User modifications / decisions on plan content: none yet
- Approved revision: —
- Conditions before implementation: Q-01 answered; plan status set to `approved`.
