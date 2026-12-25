# TrailBlaze Adventures

A complete static website for TrailBlaze Adventures, an original fictional adventure tour operator for Bangladesh. Site #115 in the professional websites series.

## Pages
- `index.html` — hero search, stats, featured adventures, activity categories, regions, how it works, guides preview, reviews, newsletter
- `adventures.html` — 14 adventures with search, activity/region/difficulty/duration/price filters, live match count, 4 sort orders, wishlist hearts, compare up to 3 trips in a modal table
- `adventure.html?id=...` — gallery, day-by-day itinerary, included/not included, meeting point, fitness, what to bring, departures with seats left, trip reviews, sticky booking panel with live total and deposit
- `booking.html` — 3-step checkout: traveller details with emergency contact and fitness declaration, extras (gear, insurance, private guide, pickup, photographer), promo codes (TRAIL10, WELCOME500, STUDENT15, SUMMIT20), group discounts, bKash/Nagad/card validation, 30% deposit or full payment, confirmation with TB-XXXXXX reference
- `manage.html` — booking lookup by reference + email, reschedule, cancel with time-based refund calculation
- `guides.html` — 8 guides filterable by specialty, request-a-guide prefills the contact form
- `dashboard.html` — bookings, wishlist, TrailPoints loyalty with tier progress, saved travellers, price-drop alert toggles, profile edit
- `login.html` / `signup.html` / `forgot.html` — localStorage accounts with salted SHA-256 password hashes (never plain text, never sent anywhere); password reset via the security question set at sign-up
- `about.html`, `contact.html` (validated, saved), `faq.html` (accordion), `pricing.html` (group discounts, private departures, deposit policy, gear rental table, group price calculator, TrailPoints tiers)

## Tech
Static HTML/CSS/JS (`style.css`, `app.js`), no build step, GitHub Pages compatible. All state (accounts, bookings, wishlist, alerts, newsletter, messages) persists in browser localStorage. Dark/light theme toggle persisted. Phone-responsive.

Design: deep forest green, ember orange and warm sand with rugged editorial serif body type.

## Images
20 photographs downloaded from Pexels under the Pexels License, stored locally in `images/` (no hotlinking). See `images/SOURCES.md` for the source URL of every file.
