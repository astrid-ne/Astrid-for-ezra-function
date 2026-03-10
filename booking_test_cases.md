# ==================================  Part 1 – Top important test cases

## Assumptions

Member-facing portal at <https://myezra-staging.ezra.com> lets a Function member book an Ezra scan, with Stripe for payments.

“First three steps” include: choosing scan, picking location/time, entering member details, and completing payment with Stripe test card.

Example structure per test case:

ID
Priority (P1–P3)
Title
Objective / risk covered
Preconditions
Steps
Expected result
Suggested 15 tests, already prioritized:

1. P1 – Successful booking with valid Stripe card and correct price applied

Risk: Core revenue path fails; Function discount or plan credit not applied; mismatch between advertised vs charged price.
2. P1 – Booking fails gracefully with declined card (Stripe test decline) and no appointment created

Use Stripe decline card (e.g., 4000 0000 0000 0002) so payment is rejected.
​

Risk: Appointment gets booked without payment; user sees generic or confusing failure.
3. P1 – Correct scan type, location, date/time are persisted from selection through confirmation and emails

Risk: User shows up at wrong place/time or for wrong scan (Full Body vs Full Body Plus).
4. P1 – Member cannot book for past dates or time slots that are already taken/blocked

Risk: Operational failures, double bookings, poor clinic experience.
​
5. P1 – Booking session reliability around payment: refresh/back navigation during payment doesn’t double-charge or double-book

Risk: Duplicate payment, ghost bookings, Stripe session not idempotent.
6. P2 – Validation on personal details: required PII (name, email, DOB, phone) is validated and stored correctly

Risk: Bad contact info prevents sending results; incorrect DOB affects contraindications.
7. P2 – Pricing and taxes/fees displayed consistently on scan selection page, checkout review, and Stripe payment page

Risk: Compliance issues and charge disputes due to inconsistent pricing.
8. P2 – Function member discount / credit correctly applied and visible before confirming payment

Risk: Members overcharged, loss of trust between Function and Ezra.
9. P2 – Cancellation/refund path after a successful booking (if available in UI)

Risk: Users cannot cancel or refunds are mis‑calculated; Stripe refund mismatch.
10. P2 – Handling of network/API errors between Ezra and Stripe (e.g., payment API returns 5xx or timeout)

Risk: Inconsistent state between Stripe payment and Ezra booking record.
11. P3 – Accessibility basics for booking steps (keyboard navigation, labels on critical fields and CTA buttons)

Risk: Users with assistive tech cannot complete booking; accessibility compliance issues.
​12. P3 – Mobile view booking flow on common viewport (e.g., iPhone 13 width)

Risk: Mobile users can’t complete booking; forms/pickers unusable.
14. P3 – Duplicate booking prevention for same user, same scan, and overlapping timeslot

Risk: Double booking and operational overhead for imaging partners.
15. P3 – Email confirmation content correctness and PII leak check

Risk: Wrong PHI/PII in emails; confirmations sent to wrong address.
16. P3 – Localization/formatting for date/time and currency (if multiple locales supported)

Risk: Misunderstood appointment times or prices for international users.

## ================================== Part 2 – Explanation of top 3

Business risk (revenue, core value)

User impact (confusion, medical risk)

Technical risk (third parties like Stripe, state consistency)

1. Successful booking with valid Stripe card and correct price

This is the primary money‑making flow: if users cannot successfully pay and book, the business loses trust, direct revenue and undermines Function’s ability to offer imaging through Ezra.

It also validates integration between scan catalog, pricing, discounts, and Stripe, which is where many real‑world bugs happen (discount not applied, wrong amount charged, or booking created but payment missing).
2. Declined card – no booking, clear messaging

Payment failures are common in production and must never result in a confirmed booking, because that creates chaos for the imaging centers and support teams.

Clear, specific error messages reduce support load and prevent users from retrying blindly or abandoning the product.
3. Correct scan/location/time persisted from selection through confirmation

Users travel to physical imaging locations and rely heavily on accurate logistical information; any mismatch could cause missed appointments, wasted facility and user time, and serious trust damage.

It also validates data consistency across micro‑flows: selection UI, backend booking, confirmation page, and email templates.
