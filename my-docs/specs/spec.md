# Spec: Airbnb

## User stories

### Story 1 — Browse stays (Priority: P1)

As a traveler, I want to browse a gallery of available stays so that I can find a place I like.

Why P1: The home page is the entry point; without browsing, users cannot reach any listing.

Acceptance scenarios:

1. Given I am on the home page, When the page loads, Then I see 6 listing cards each showing a gray placeholder photo, stay name, location, dates, nightly price, and rating.
2. Given I see the listing gallery, When I click any listing card, Then I go to the Listing Detail page for that stay.

### Story 2 — View listing details (Priority: P1)

As a traveler, I want to see photos, description, amenities, and pricing for a stay so that I can decide whether to reserve it.

Why P1: Users need full details before committing to a reservation.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When the page loads, Then I see the title "Luxury apartment in Gangnam", rating "4.92 · 128 reviews", location "Seoul, South Korea", a 5-box photo gallery, host and room info, a short description, an amenities list, and a "This is a rare find." callout.
2. Given I am on the Listing Detail page, When I look at the reserve card, Then I see the nightly price, check-in/check-out dates, guest count, a "Reserve" button, and a price breakdown.
3. Given I am on the Listing Detail page, When I click "Reserve", Then I go to the Booking Confirmation page.

### Story 3 — Confirm reservation (Priority: P1)

As a traveler, I want to see a confirmation of my reservation so that I know my booking details.

Why P1: Users need assurance that their reservation was recorded.

Acceptance scenarios:

1. Given I clicked "Reserve" on the Listing Detail page, When the Booking Confirmation page loads, Then I see "Your reservation" with status "CONFIRMED", stay name "Luxury apartment in Gangnam", and reservation code "XMPQKAPZ6D".
2. Given I am on the Booking Confirmation page, When I look at the price details card, Then I see a gray placeholder thumbnail, rating, "Your booking is protected by aircover", a price breakdown, and "Total (USD)".
3. Given I am on the Booking Confirmation page, When I click "Back to Home", Then I go to the home page.

### Story 4 — Navigate between pages (Priority: P1)

As a traveler, I want to navigate between pages using the top navigation bar so that I can move through the site.

Why P1: Consistent navigation ties the three pages together.

Acceptance scenarios:

1. Given I am on any page, When I click the Airbnb logo in the top navigation bar, Then I go to the home page.
2. Given I am on the home page, When I type in the search bar, Then only the listing cards whose name matches the typed word are shown. If nothing matches, no cards are shown.
3. Given I am on the home page, When I click a category tab, Then only the listing cards matching that category are shown.

## Edge cases

- If a listing has no photo: a gray placeholder box is shown.
- If the amenities list is empty: the amenities section is not shown.

## Functional requirements

- FR-001: The site MUST show 6 listing cards on the home page with the stays provided in the documents.
- FR-002: Users MUST be able to click a listing card to go to the Listing Detail page.
- FR-003: The Listing Detail page MUST show the title, rating, reviews, location, photo gallery, host info, description, amenities, rare-find callout, and reserve card.
- FR-004: Users MUST be able to click "Reserve" to go to the Booking Confirmation page.
- FR-005: The Booking Confirmation page MUST show the reservation status, stay name, reservation code, price breakdown, and total.
- FR-006: Users MUST be able to click "Back to Home" to return to the home page.
- FR-007: All booking is demo only — no real reservation is made.

## Key entities

- Listing: name, location, dates, nightly price (USD), rating, photo (gray placeholder)
- Reservation: status, stay name, reservation code, price breakdown, total (USD)

## Success criteria

- SC-001: A user can go from the home page to a listing detail to a booking confirmation and back home using only clicks.
- SC-002: Each page matches its Figma design (layout, spacing, and copy).

## Clarifications

### Session 2026-12-10

- Q: No real photos are needed? → A: Yes, use simple gray placeholder boxes matching the Figma design. (chosen in chat)
- Q: What do the search bar and category tabs do on the home page? → A: Search filters listings by name; category tabs filter by category. (chosen in chat)
- Q: Which category labels? → A: All, Apartments, Houses, Studios, Lofts, Villas. (chosen in chat)
- Q: Which amenities? → A: Wi-Fi, Kitchen, Pool, Gym, Parking, Washer. (chosen in chat)
- Q: Custom parts (TopNav, PhotoGallery, ListingCard, ReserveCard, ReservationCallout): build from Figma or leave out? → A: Build all 5 from Figma. (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, modern, minimal. (chosen in chat)
- Q: What voice and tone should the site use? → A: Friendly and helpful. (chosen in chat)
- Q: Short description text on Listing Detail? → A: "Bright, modern two-bedroom apartment in the heart of Gangnam with panoramic city views. Walking distance to cafes, restaurants, and subway stations—ideal for work trips or weekend stays in Seoul." (chosen in chat)
- Q: Reserve card values? → A: $189/night × 5 nights, $25 cleaning fee, $50 service fee, total $1,020. (chosen in chat)
- Q: Price details on confirmation page? → A: Same as reserve card: rating 4.92, $189 × 5 nights = $945, Cleaning fee $25, Service fee $50, Total $1,020. (chosen in chat)
- Q: How else will you know the website works? → A: Each page matches its Figma design. (chosen in chat)
