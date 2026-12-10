---
kind: page
pages: [Home, Listing, Booking]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=519-3132
facts_complete: true
open_questions: 0
---

# Airbnb Pages — simplified versions

> Using existing components: Card, Button, DashedBorder

## 1. Request

Create simplified versions of 3 Airbnb pages using existing Storybook components:
- **Home** (from Figma "Home" node 519:2817)
- **Listing** (from Figma "Detail" node 519:3132)  
- **Booking** (from Figma "Booking" node 519:3584)

## 2. Pages and routes

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero + Card grid + footer links |
| Listing | `/listing` | Listing detail with cards + footer |
| Booking | `/booking` | Booking confirmation with reservation card + footer |

## 3. Components used

- **Card** — listing cards with Image, Heart, Info, Price, Rating subcomponents
- **Button** — primary/secondary actions
- **DashedBorder** — decorative borders where needed

## 4. Page structures

### Home page (`/`)
- **Navigation**: Logo + Login button
- **Hero**: "Start Your Trip with Airbnb" heading
- **Card grid**: "Stay in Seoul" section with 4 Card components (DefaultCard variant)
- **Footer links**: Tab list (Popular, Arts & culture, Beach...) + link columns
- **Footer**: Support / Hosting / Airbnb sections

### Listing page (`/listing`)
- **Navigation**: Logo + Login button
- **Content**: Listing detail with Card components showing different variants
- **Footer**: Same as Home

### Booking page (`/booking`)
- **Navigation**: Logo + Login button
- **Content**: Reservation Confirmation Card + Price Details
- **Footer**: Same as Home

## 5. Implementation approach

Create 3 new Storybook stories under `Pages/` that compose existing components:
- `src/pages/Home.stories.tsx`
- `src/pages/Listing.stories.tsx`
- `src/pages/Booking.stories.tsx`

Each story will use Card, Button, and layout elements to build the page structure.

## 6. Verification

- All 3 pages render in Storybook
- Components are reused (no duplication)
- Typecheck passes
- Visual review in Storybook

## 7. User review

- Approved revision: —
- Conditions: User approves plan
