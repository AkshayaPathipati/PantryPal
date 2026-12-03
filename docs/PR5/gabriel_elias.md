# Gabriel Elias

## PR5 risks

### R1 — Existing recipe submission breaks for recipes without images  

- **Risk (CTC):** Given that the existing recipe submission functionality must be modified to support image uploads, then there is concern that submitting a recipe without an image will fail or return an error instead of saving the recipe successfully. 
- **Category:** Technical
- **Probability (P):** 0.40
- **Impact:** 2 — Critical
- **Cost:** 2 days
- **Exposure:** 0.80 days

### R3 — Uploaded recipe images fail to save or display correctly

- **Risk (CTC):** Given that the application must store valid recipe images and retrieve them through a saved media reference, then there is concern that storage or retrieval failures will prevent uploaded images from appearing in saved recipes and delay feature completion. 
- **Category:** Technical 
- **Probability (P):** 0.50
- **Impact:** 2 — Critical
- **Cost:** 3 days
- **Exposure:** 1.50 days 

## RMMM for owned risk above the cutoff

### R3 — Uploaded recipe images fail to save or display correctly

- **Owner:** Gabriel Elias
- **Response:** Mitigate
- **Mitigation:** Test image uploads and retrieval using valid JPG, JPEG, PNG, and WebP files. Verify that uploaded images save successfully, are linked to the correct recipes, and display properly whenever users view those recipes. 
- **Monitoring / trigger:** A valid image uploads successfully, but cannot be retrieved or displayed when the user views the saved recipe. 
- **Management:** Investigate the image storage location and media reference, resolve the storage or retrieval issue, then rerun the image upload and display tests before completing the feature. 
- **Status:** Open

## AI disclosure

ChatGPT was used to help with grammar and wording. All risk selections, estimates, and final decisions were reviewed and completed by me. 