---
kind: page
site: Airbnb
revision: 3
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/Listing.png; my-website/figma/Booking.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

## 1. Source and evidence

- Source: Existing Storybook pages (Pages → Home, Listing, Booking) — visual design preserved exactly.
- Figma screens: `my-website/figma/Home.png`, `my-website/figma/Listing.png`, `my-website/figma/Booking.png`
- Spec: `my-docs/specs/plan.md` (Website section — pages, routes, sections, copy)
- Components used: Button, Card, DashedBorder (from Storybook catalog)

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Button": {
      "codeHash": "53fe561243f560325ab9897ba3ee32fff233768a64c4ee34f4dda384b9955627",
      "cssHash": "bf8df2913d756e68fa8f2d5a1381ea39ed7311190652d952de3af1fd3ab90300",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "1680d623d5ec32c5c9b16773603562112c8ad86455b08b0205d9c33e49595f20"
    },
    "Card": {
      "codeHash": "fc14756d4fbb0ab1961c668b567a443383100a9d03ddf17bd247edca1b0f89f8",
      "cssHash": "386a86a2b9709582e5ea7ebcdc689f66b474e8c4e5d49821128a5e070f65ea6b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "1680d623d5ec32c5c9b16773603562112c8ad86455b08b0205d9c33e49595f20"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Airbnb",
      "evidence": "Storybook Pages/Home; my-website/figma/Home.png",
      "responsive": "1440px desktop, fixed width",
      "sections": [
        { "id": "nav", "items": [
          { "id": "logo-btn", "component": "Button", "props": { "variant": "tertiary" }, "children": ["airbnb"], "states": ["default"] },
          { "id": "signup-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Sign up"], "states": ["default"] },
          { "id": "login-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Log in"], "states": ["default"] }
        ]},
        { "id": "hero", "items": [
          { "id": "hero-content", "component": "Card", "props": {}, "children": ["Start Your Trip with Airbnb", "Find your perfect place to stay"], "states": ["default"] }
        ]},
        { "id": "listings", "items": [
          { "id": "listing-grid", "component": "Card", "props": {}, "children": ["12 listing cards with hover effect, click navigates to /detail"], "states": ["default"] }
        ]},
        { "id": "inspiration", "items": [
          { "id": "category-tabs", "component": "Card", "props": {}, "children": ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips", "Airbnb-friendly"], "states": ["default"] },
          { "id": "getaway-list", "component": "Card", "props": {}, "children": ["12 getaway destination items"], "states": ["default", "expanded"] },
          { "id": "show-more-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Show more"], "states": ["default", "expanded"] }
        ]},
        { "id": "footer", "items": [
          { "id": "footer-columns", "component": "Card", "props": {}, "children": ["Support links", "Hosting links", "Airbnb links"], "states": ["default"] }
        ]}
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Listing",
      "path": "/detail",
      "title": "Listing Detail · Airbnb",
      "evidence": "Storybook Pages/Listing; my-website/figma/Listing.png",
      "responsive": "1440px desktop, fixed width",
      "sections": [
        { "id": "nav", "items": [
          { "id": "logo-btn", "component": "Button", "props": { "variant": "tertiary" }, "children": ["airbnb"], "states": ["default"] },
          { "id": "signup-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Sign up"], "states": ["default"] },
          { "id": "login-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Log in"], "states": ["default"] }
        ]},
        { "id": "gallery", "items": [
          { "id": "image-gallery", "component": "Card", "props": {}, "children": ["5-image grid gallery"], "states": ["default"] }
        ]},
        { "id": "content", "items": [
          { "id": "listing-info", "component": "Card", "props": {}, "children": ["Luxury apartment with stunning city view", "4.92 · 128 reviews", "Seoul, South Korea"], "states": ["default"] },
          { "id": "amenities", "component": "Card", "props": {}, "children": ["Wifi", "Kitchen", "Washer", "Dryer", "Air conditioning", "Heating", "TV", "Free parking"], "states": ["default"] },
          { "id": "reserve-card", "component": "Card", "props": {}, "children": ["$189 night", "Check-in", "Checkout", "Guests dropdown 1-4", "Reserve button", "Price details"], "states": ["default"] },
          { "id": "reserve-btn", "component": "Button", "props": { "variant": "primary", "size": "l" }, "children": ["Reserve"], "states": ["default"] }
        ]},
        { "id": "detail-footer", "items": [
          { "id": "footer-columns", "component": "Card", "props": {}, "children": ["Support links", "Hosting links", "Airbnb links"], "states": ["default"] }
        ]}
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Booking Confirmed · Airbnb",
      "evidence": "Storybook Pages/Booking; my-website/figma/Booking.png",
      "responsive": "1440px desktop, fixed width",
      "sections": [
        { "id": "nav", "items": [
          { "id": "logo-btn", "component": "Button", "props": { "variant": "tertiary" }, "children": ["airbnb"], "states": ["default"] },
          { "id": "signup-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Sign up"], "states": ["default"] },
          { "id": "login-btn", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Log in"], "states": ["default"] }
        ]},
        { "id": "confirmation", "items": [
          { "id": "confirm-heading", "component": "Card", "props": {}, "children": ["Booking confirmed!"], "states": ["default"] },
          { "id": "reservation-details", "component": "Card", "props": {}, "children": ["Dates: Nov 15-20, 2024", "Guests: 2", "Code: ABC123XYZ"], "states": ["default"] },
          { "id": "price-details", "component": "Card", "props": {}, "children": ["$189 x 5 nights = $945", "Cleaning fee: $50", "Service fee: $142", "Total: $1,137"], "states": ["default"] }
        ]},
        { "id": "action", "items": [
          { "id": "view-trips-btn", "component": "Button", "props": { "variant": "primary", "size": "l" }, "children": ["View your trips"], "states": ["default"] }
        ]},
        { "id": "accommodation", "items": [
          { "id": "accommodation-card", "component": "Card", "props": {}, "children": ["Luxury apartment with stunning city view", "Entire rental unit in Seoul", "4.92 · 128 reviews"], "states": ["default"] }
        ]},
        { "id": "booking-footer", "items": [
          { "id": "footer-columns", "component": "Card", "props": {}, "children": ["Support links", "Hosting links", "Airbnb links"], "states": ["default"] }
        ]}
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

## 2. Pages, routes and interactions

| Page | Route | Title | Key interactions |
|---|---|---|---|
| Home | / | Airbnb | Logo → /, Sign up/Log in → demo modal, Listing cards → /detail (hover effect), Category tabs → active underline, Show more/less → toggle items, Footer links → demo toast |
| Listing | /detail | Listing Detail · Airbnb | Logo → /, Sign up/Log in → demo modal, Reserve → /booking, Guests → 1–4 dropdown, Footer links → demo toast |
| Booking | /booking | Booking Confirmed · Airbnb | Logo → /, Sign up/Log in → demo modal, View your trips → /, Accommodation card → /detail, Footer links → demo toast |

## 3. Facts and decisions

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Screens, sections, copy | 3 Storybook pages (Home, Listing, Booking) with exact inline styles and copy | Preserve visual design exactly; add interaction layer on top | Confirmed in chat |
| Parts and props | Button (variant, size, onClick), Card (Image, Info, Rating, Price), DashedBorder | Use existing Storybook component APIs | Confirmed in chat |
| Routes and events | /, /detail, /booking; window.location.href navigation | Simple full-page navigation; scroll-to-top is automatic | Confirmed in chat |
| Layout and viewport | 1440px fixed width, desktop only | No responsive breakpoints; matches Storybook | Confirmed in chat |

## 4. Q&A

| Question ID | Decision needed | Student answer | Status |
|---|---|---|---|
| — | All decisions provided in the student's request | — | resolved |

## 5. Verification

| Check | Method | Evidence |
|---|---|---|
| No TypeScript errors | `pnpm typecheck` | |
| No build errors | `pnpm web:build` | |
| Page routing works | `pnpm web:dev` + browser test | |
| All click interactions fire | Manual browser testing | |
| ai:check-page each page | `pnpm ai:check-page <Name>` | |
