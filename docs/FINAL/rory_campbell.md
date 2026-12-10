# Rory Campbell — Team 12

## 1. My Part

I wrote and ran frontend and backend acceptance tests for the recipe image-upload feature. My tests cover unsupported file types, images larger than 5 MB, recipes submitted without an image, valid image submission, and backend recipe deletion. My work addressed [Issue #170](https://github.com/AkshayaPathipati/PantryPal/issues/170).

## 2. My Code

- [Frontend testing PR](https://github.com/AkshayaPathipati/PantryPal/pull/180)
- [Backend testing PR](https://github.com/AkshayaPathipati/PantryPal/pull/183)

## 3. My Tests

### Frontend Tests

Test file: `client/src/UploadImage.test.js`

- **AC2a:** Rejects unsupported GIF images with a clear JPG/PNG error.
- **AC2b:** Rejects unsupported WEBP images with a clear JPG/PNG error.
- **AC3:** Rejects images larger than 5 MB with a clear error.
- **AC4:** Allows a recipe without an image to submit successfully.

### Backend Tests

Test file: `server/validation.test.js`

- **AC1:** Accepts valid JPEG and PNG images.
- **AC2:** Rejects unsupported GIF and WEBP images.
- **AC3:** Rejects images larger than 5 MB.
- **AC4:** Accepts recipes submitted without an image.
- Confirms that a recipe can be deleted successfully.
- Confirms that deleting a missing recipe returns a 404 error.

### Before and After Screenshots

![Tests before the image functionality was added](screenshots/rory_campbell_test_before.png)

![Tests after the image functionality was added](screenshots/rory_campbell_test_after.png)

## 4. Full Suite

After my pull request was merged into `main`, I ran the complete frontend and backend test suites.

The frontend tests included the image-upload tests, recipe-search tests, and application tests. The backend tests included recipe validation, image validation, oversized-image rejection, missing-image handling, and recipe deletion.

All tests passed after updating the old delete-test URL to the current Render backend URL. No regressions remained.

![Full test suite results](screenshots/rory_campbell_full_suite.png)

## 5. My Risk

**Risk ID:** R9 — Privacy risk from uploaded images

**Trigger:** The trigger did not fire during testing. No privacy incident or unsafe image-sharing issue was observed.

**What I did:** I tested the image-upload validation for unsupported file types and oversized images. The frontend and backend reject GIF, WEBP, and images larger than 5 MB while still allowing valid JPEG and PNG files. I also verified that recipes without images continue to work.

**Final status:** Watching

The risk remains under observation because users could still upload images containing private information or people without their consent.

## 6. AI Disclosure

AI assistance was used to format this file but all other work is my own.
