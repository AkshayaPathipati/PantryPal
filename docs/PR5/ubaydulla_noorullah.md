# Ubaydulla Noorullah

## PR5 risks

### R3: Inherited server code breaks when we add image upload

- **Risk (CTC):** Given that we inherited the PantryPal server from another team and it has no existing upload handling or file storage, then there is concern that adding image uploads and saving image references breaks the current recipe save route or the recipe card display.
- **Category:** Technical
- **Probability (P):** 0.50
- **Impact:** 2 (Critical)
- **Cost:** 3 days
- **Exposure:** 1.50 days

### R4: Finals week cuts into the build window

- **Risk (CTC):** Given that the build window from Dec 3 to Dec 10 lines up with finals for all four of us, then there is concern that one piece of the upload feature (client, server, or tests) is not finished on time and the feature can't be merged by Dec 10.
- **Category:** Project
- **Probability (P):** 0.60
- **Impact:** 2 (Critical)
- **Cost:** 2 days
- **Exposure:** 1.20 days

## RMMM for owned risk above the cutoff

### R3: Inherited server code breaks when we add image upload

- **Owner:** Ubaydulla Noorullah
- **Response:** Mitigate
- **Mitigation:** Before writing upload code, run the app and the existing tests to get a baseline, trace how the recipe save route and recipe card work, and add a test that saves a recipe with no image so we know the old path still works.
- **Monitoring / trigger:** The no-image recipe test fails, or saving a recipe returns an error after an upload PR is merged.
- **Management:** Revert the merge on main so recipes still save, fix it on the feature branch, and if the fix takes more than a day, ship the recipe save with the no-image fallback first and add the upload after.
- **Status:** Open

## AI disclosure

I used Claude to help word my risks and RMMM. I picked the risks and checked the numbers myself.
