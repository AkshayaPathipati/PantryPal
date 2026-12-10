# Ubaydulla Noorullah, Team 12

## 1. My Part

I wrote and ran integration tests for the recipe image-upload feature. My tests cover AC5, which makes sure double clicking Submit while an image is still uploading doesn't save a duplicate recipe. I also ran the full test suite on `main` to check for regressions, closed out my risk, and added the image upload instructions to the README. My work addressed [Issue #184](https://github.com/AkshayaPathipati/PantryPal/issues/184).

## 2. My Code

- [Integration testing PR](https://github.com/AkshayaPathipati/PantryPal/pull/185)

## 3. My Tests

### Frontend Tests

Test file: `client/src/UploadImageDoubleSubmit.test.js`

- **AC5:** Double clicking Submit with an image attached only sends the recipe once, and the image is included in that one request.
- **AC5:** The Submit button changes to "Submitting..." and is disabled while the image upload is pending, so it can't be clicked again.

Both tests fake a slow upload by replacing `fetch` with a request that never finishes. The lock that makes them pass is the `submittingRef` check in `handleSubmit()`, which was my PR4 fix for Issue #124.

### Before and After Screenshots

Before: I ran the tests against the old `Upload.tsx` (commit `99d58ce`) from before the image feature was added. Both tests fail because the old form has no image field.

![Tests before the image functionality was added](screenshots/ubaydulla_noorullah_test_before.png)

After: on current `main`, both tests pass.

![Tests after the image functionality was added](screenshots/ubaydulla_noorullah_test_after.png)

## 4. Full Suite

After my pull request was merged into `main`, I ran the complete frontend and backend test suites. Frontend: 22 passed. Backend: 11 passed.

On my first run, one old frontend test failed. The delete test in `App.test.js` still expected the old Render URL after the backend URL changed on Dec 9. Rory updated the URL in commit `06efdc9`, and the rerun below passes with no regressions remaining.

![Full test suite results](screenshots/ubaydulla_noorullah_full_suite.png)

## 5. My Risk

**Risk ID:** R6, finals week cuts into the build window

**Trigger:** The trigger fired. The image feature work landed on Dec 9, which was past our Dec 8 team deadline.

**What I did:** Our mitigation was setting a Dec 8 deadline to leave two days of buffer before Dec 10. The buffer covered the slip, so everything merged before the code freeze and we didn't have to drop AC5.

**Final status:** Closed

## 6. AI Disclosure

I used Claude to help me figure out my part, explain how the test code works, and help present my findings for the presentation. I ran every test myself and took all the screenshots.