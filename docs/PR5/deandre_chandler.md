# Deandre Chandler

## PR5 risks

### R4 — Server cannot accept image uploads

- **Risk (CTC):** Given that the server only parses JSON (default limit of about 100 KB) and has no file upload handling, then there is concern that images up to 5 MB will be rejected and the request format will need late rework.
- **Category:** Technical
- **Probability (P):** 0.70
- **Impact:** 2 — Critical
- **Cost:** 2 days
- **Exposure:** 1.40 days

### R8 — Hardcoded backend URL blocks local integration testing

- **Risk (CTC):** Given that the frontend hardcodes the live Render backend URL, then there is concern that upload changes cannot be tested against local server code, which will delay integration.
- **Category:** Technical
- **Probability (P):** 0.70
- **Impact:** 2 — Critical
- **Cost:** 1.5 days
- **Exposure:** 1.05 days

## RMMM for owned risk above the cutoff

### R4 — Server cannot accept image uploads

- **Owner:** Deandre Chandler
- **Response:** Mitigate
- **Mitigation:** Before building the upload control, agree with the backend owner on one request format (multipart/form-data with an `image` field), the upload middleware, where images are stored, and the 5 MB limit. Write it down in the feature Issue and test it with a small end-to-end upload first.
- **Monitoring / trigger:** By Dec 5 the request format is not written in the feature Issue, or a test upload of a valid image under 5 MB is rejected by the server.
- **Management:** Pause frontend integration, pair with the backend owner to fix the server's upload handling, and keep text-only recipe submission working. If it is not fixed by Dec 8, file a change request to lower the size limit or move image upload past Dec 10.
- **Status:** Open

## AI disclosure

Claude was used to review the inherited code and draft these risks, estimates, and the RMMM plan. I reviewed and approved the final content.
