# =========Question 2 - Part 2 – HTTP requests for that test

Assumed endpoints:

GET /api/members/{memberId}/questionnaires/{questionnaireId}

POST /api/members/{memberId}/questionnaires/{questionnaireId}/begin

Example requests:

Get questionnaire – cross‑member read attempt

text
GET /api/members/{memberBId}/questionnaires/{questionnaireBId} HTTP/1.1
Host: staging-hub.ezra.com
Authorization: Bearer <MemberA_JWT>
Accept: application/json
Expected:

text
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": "forbidden"
}
(or 404 without leaking that Member B exists).

Begin questionnaire – cross‑member write attempt

text
POST /api/members/{memberBId}/questionnaires/{questionnaireBId}/begin HTTP/1.1
Host: staging-hub.ezra.com
Authorization: Bearer <MemberA_JWT>
Content-Type: application/json
Accept: application/json

{
  "consent": true
}
Expected: same 403/404 style, with no PHI in the body.
