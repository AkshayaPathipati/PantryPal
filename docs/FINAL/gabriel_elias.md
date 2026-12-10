# Gabriel Elias — Team 12

## 1. My Part

I worked on the backend support for recipe image uploads in PantryPal. I added JPEG and PNG image format checks, enforced the 5 MB image limit, and updated the backend to save uploaded images with recipes. I also added validation for recipe fields and maintained support for saving recipes without an image. 

**Issue:** [#169 – Backend recipe image upload support](https://github.com/AkshayaPathipati/PantryPal/issues/169)

## 2. My Code

- [Merged PR – Backend image upload and recipe schema changes](https://github.com/AkshayaPathipati/PantryPal/pull/179)

## 3. My Tests

Test file: `server/imageValidation.test.js`

- [AC3 – Image Size Validation Tests (#186)](https://github.com/AkshayaPathipati/PantryPal/pull/186)
  - Test 1: Verifies that a 4 MB image is accepted by the server.
  - Test 2: Verifies that an image exactly 5 MB is accepted by the server.
  - Both tests failed against the original server code with HTTP 413 and passed against the updated server code.

### Before Screenshot

![AC3 tests failing against the original server code](screenshots/gabriel_elias_test_before.png)

### After Screenshot

![AC3 tests passing against the updated server code](screenshots/gabriel_elias_test_after.png)

## 4. Full Suite

![Full test suite](screenshots/gabriel_elias_full_suite.png)

- **Test results:** 24 tests passed, 0 tests failed.
- **Remaining failures:** None. All tests passed.

## 5. My Risk

### R1 – Recipes Without Images
- **Trigger:** Did not fire. Recipes without images saved successfully.
- **What I did:** Tested submitting a recipe without an image and confirmed it saved successfully.
- **Final status:** Closed.

### R3 – Image Storage and Retrieval
- **Trigger:** Did not fire. Uploaded images displayed on saved recipes after refreshing the page.
- **What I did:** Uploaded a valid image and confirmed it displayed on the saved recipe after refreshing.
- **Final status:** Closed.

## 6. AI Disclosure 

I used ChatGPT to help explain backend concepts and understand image validation. I reviewed the explanations and made and tested my own code changes.