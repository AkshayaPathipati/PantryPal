# Deandre Chandler

## PR5 risks

### R4 — Server cannot accept image uploads

- **Risk (CTC):** Given that the server only accepts JSON and has no file upload handling, then there is concern that it will reject recipe images and delay the feature.
- **Category:** Technical
- **Probability (P):** 0.70
- **Impact:** 2 — Critical
- **Cost:** 2 days
- **Exposure:** 1.40 days

### R8 — Hardcoded backend URL blocks local integration testing

- **Risk (CTC):** Given that the frontend hardcodes the live backend URL, then there is concern that we cannot test uploads locally before deploying.
- **Category:** Technical
- **Probability (P):** 0.70
- **Impact:** 2 — Critical
- **Cost:** 1.5 days
- **Exposure:** 1.05 days

## RMMM for owned risk above the cutoff

### R4 — Server cannot accept image uploads

- **Owner:** Deandre Chandler
- **Response:** Mitigate
- **Mitigation:** Agree on the upload format with the backend owner, write it in the feature Issue, and test one small upload before building the form.
- **Monitoring / trigger:** The format is not in the feature Issue by Dec 5, or the server rejects a valid image under 5 MB.
- **Management:** Pause the frontend work and fix the server with the backend owner. If it still fails on Dec 8, file a change request to lower the size limit or move image upload past Dec 10.
- **Status:** Open

## AI disclosure

Claude was used to review the assignment and check my work against the rubric. I wrote the risks, estimates, and RMMM plan myself and approved the final content.
