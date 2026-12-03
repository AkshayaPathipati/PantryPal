# Risk Register: Group 12

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| R2 | Given that the recipe form and API do not enforce file type or size rules, then there is concern that a bad upload will be accepted or leave a recipe with a broken image reference. | Technical | 0.60 | 2 | 3 | 1.80 | Mitigate | The API accepts a non-image or oversized file, or returns an unclear error | Rory Campbell | Open |
| R3 | Given that images must be stored and retrieved through a saved reference, then there is concern that a storage or retrieval failure will keep them from showing on saved recipes. | Technical | 0.50 | 2 | 3 | 1.50 | Mitigate | A valid image uploads but does not show on the saved recipe | Gabriel Elias | Open |
| R4 | Given that the server only accepts JSON and has no file upload handling, then there is concern that it will reject recipe images and delay the feature. | Technical | 0.70 | 2 | 2 | 1.40 | Mitigate | The format is not in the feature Issue by Dec 5, or the server rejects a valid image under 5 MB | Deandre Chandler | Open |
| R6 | Given that the build window from Dec 3 to Dec 10 lines up with finals for all four of us, then there is concern that one piece of the upload feature (client, server, or tests) is not finished on time and the feature can't be merged by Dec 10. | Project | 0.60 | 2 | 2 | 1.20 | Mitigate | Any feature Issue still in Todo on Dec 6, or a teammate silent for 2 days | Ubaydulla Noorullah | Open |
| **CUTOFF: 1.10 days** | | | | | | | | | | |
| R8 | Given that the frontend hardcodes the live backend URL, then there is concern that we cannot test uploads locally before deploying. | Technical | 0.70 | 2 | 1.5 | 1.05 | | | Deandre Chandler | Open |
| R5 | Given that the PantryPal code we inherited has few or no automated tests for the recipe form and recipe API, then there is concern that building a test setup for all five acceptance criteria takes longer than planned and we can't prove the upload feature works by Dec 10. | Technical | 0.50 | 2 | 2 | 1.00 | | | Ubaydulla Noorullah | Open |
| R7 | Given that the work is split across four people, then there is concern that the client and server will use different field names or validation rules and need rework. | Project | 0.50 | 2 | 2 | 1.00 | | | Rory Campbell | Open |
| R1 | Given that recipe submission must change to support images, then there is concern that recipes without an image will fail to save. | Technical | 0.40 | 2 | 2 | 0.80 | | | Gabriel Elias | Open |
