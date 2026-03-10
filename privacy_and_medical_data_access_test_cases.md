# ============================ Question 2 – Privacy & Medical Data Access

Part 1 – Integration test case: prevent cross‑member medical data access
Use the “Begin Medical Questionnaire” hint to design an authorization-focused integration test.

Assumptions:
Each member has a unique ID and associated medical questionnaire data.
The questionnaire is accessed via authenticated APIs behind the user portal (staging-hub.ezra.com).
​

## Test case sketch

Title: Member cannot access another member’s medical questionnaire data

Objective: Verify that authorization is enforced at the API level so an authenticated member cannot read, update, or start another member’s medical questionnaire.

Preconditions:

Member A and Member B exist with distinct accounts.

Both have valid sessions; Member A has at least one questionnaire initiated.

Steps:

Log in as Member A.

Capture Member A’s auth token (e.g., JWT) and Member A’s questionnaire ID.

Obtain or construct a questionnaire ID that belongs to Member B (e.g., from test data seeding).

Call the “Get questionnaire” endpoint using Member A’s token but Member B’s questionnaire ID.

Call the “Update questionnaire” or “Begin medical questionnaire” endpoint with Member A’s token and Member B’s ID.

Expected results:

Both calls respond with 403 Forbidden or 404 Not Found.

Response contains no PHI (no names, DOB, scan details) belonging to Member B.

Security audit logs record the denied access attempt.

This is an integration test because it goes through real authentication, routing, and authorization layers, not just unit‑level checks.
