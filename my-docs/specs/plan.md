# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-
- Mood words: Clean, modern, minimal

### Token intent

- Main action: From Figma (the kit brings in the real token values)
- Text: From Figma (the kit brings in the real token values)
- Notes from the documents: Desktop width 1440px. All colors and fonts come from the Figma file via the kit's tokens. Gray placeholder boxes for all photos.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | "Reserve", "Back to Home", "Become a Host" | Story 2, 3, 4; FR-004, FR-006 |
| Text | All headings, labels, descriptions | All stories |
| Search | Search bar: "Anywhere", "Any week", "Add guests" | Story 4 |
| Tabs | Category row tabs | Story 1 |
| Tag | Amenities list items | Story 2 |
| Link | Airbnb logo link, navigation links | Story 4 |
| Card | Listing cards, price details card | Story 1, 3 |
| StructuredList | Amenities list, price breakdown | Story 2, 3 |
| Icon | Airbnb logo, profile menu, other icons | Story 4 |
| TopNav (build from Figma) | Top navigation bar layout (logo + search + "Become a Host" + profile menu) | Story 4 |
| PhotoGallery (build from Figma) | 5-box gray placeholder photo gallery on Listing Detail | Story 2 |
| ListingCard (build from Figma) | Listing card layout (photo, name, location, rating, price) | Story 1 |
| ReserveCard (build from Figma) | Reserve card (dates, guests, price breakdown, "Reserve" button) | Story 2 |
| ReservationCallout (build from Figma) | "Your reservation" confirmed callout with reservation code | Story 3 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb | Browsing stays | Story 1, 4; FR-001, FR-002 |
| ListingDetail | /detail | Listing Detail · Airbnb | Viewing one stay's photos, description, amenities, and booking box | Story 2; FR-003, FR-004 |
| BookingConfirmation | /booking | Booking Confirmed · Airbnb | Showing the confirmed reservation summary | Story 3; FR-005, FR-006 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top Navigation bar | TopNav (build from Figma), Link, Search, Button, Icon | "Anywhere", "Any week", "Add guests", "Become a Host", Airbnb logo |
| Category row | Tabs | "All", "Apartments", "Houses", "Studios", "Lofts", "Villas" |
| Listing gallery | ListingCard (build from Figma), Card, Text | 6 stays: "Luxury apartment in Gangnam" · "Cozy studio in Hongdae" · "Modern loft in Itaewon" · "Penthouse suite" · "Garden villa" · "City view studio" — each with location, dates, price, rating |

#### ListingDetail (/detail)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top Navigation bar | TopNav (build from Figma), Link, Search, Button, Icon | Same as Home |
| Title & photo gallery | Text, PhotoGallery (build from Figma) | "Luxury apartment in Gangnam", "4.92 · 128 reviews", "Seoul, South Korea" |
| Listing info & amenities | Text, Tag, StructuredList | "Entire rental unit hosted by Jane · 4 guests · 2 bedrooms · 2 beds · 1 bath", "Bright, modern two-bedroom apartment in the heart of Gangnam with panoramic city views. Walking distance to cafes, restaurants, and subway stations—ideal for work trips or weekend stays in Seoul.", "Wi-Fi", "Kitchen", "Pool", "Gym", "Parking", "Washer", "This is a rare find." |
| Reserve card | ReserveCard (build from Figma), Button, StructuredList, Text | "$189 night", Check-in: "11/15/2026", Check-out: "11/20/2046", "1 guest", "Reserve", "$189 × 5 nights = $945 \| Cleaning fee: $25 \| Service fee: $50 \| Total: $1,020" |

#### BookingConfirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top Navigation bar | TopNav (build from Figma), Link, Search, Button, Icon | Same as Home |
| Reservation callout | ReservationCallout (build from Figma), Text | "Your reservation", "CONFIRMED", "Luxury apartment in Gangnam", "XMPQKAPZ6D" |
| Price details card | Card, StructuredList, Text | "4.92", "Your booking is protected by aircover", "$189 × 5 nights = $945 \| Cleaning fee: $25 \| Service fee: $50 \| Total: $1,020", "Total (USD)" |
| Action button | Button, Link | "Back to Home" |

### Data and actions

- Home → ListingDetail: clicking any listing card navigates to /detail (demo data, 6 stays from documents).
- ListingDetail → BookingConfirmation: clicking "Reserve" navigates to /booking (demo — no real booking is made).
- BookingConfirmation → Home: clicking "Back to Home" or the Airbnb logo navigates to /.
- All data is static and demo only.
