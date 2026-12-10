# Deandre Chandler — Team 12

## 1. My Part

I built the optional recipe image upload on the recipe form. It accepts one JPG or PNG up to 5 MB, shows a preview, shows a clear error for any other file, and sends the image to the server with the recipe. My work addressed Issue #168.

## 2. My Code

PR #177: Frontend image upload

## 3. My Tests

Test file: client/src/UploadImage.test.js

**AC1:** A valid PNG under 5 MB shows a preview and is sent with the recipe.

**AC2:** A non-image file shows the error "Please choose a JPG or PNG image." with no preview, and no image is sent.

![Tests before the image functionality was added](screenshots/deandre_chandler_test_before.png)

![Tests after the image functionality was added](screenshots/deandre_chandler_test_after.png)

## 4. Full Suite

![Full test suite on main](screenshots/deandre_chandler_full_suite.png)

Still failing: the App.test.js test "sends a delete request when deletion is confirmed". It still expects the old Render URL after PR #182 moved the app to a new one.

## 5. My Risk

**Risk ID:** R4, server cannot accept image uploads

**Trigger:** The trigger fired. The upload format was not in the feature Issue by Dec 5, and the server rejected a valid image under 5 MB because its default 100 KB limit was too small for a 200 KB image.

**What I did:** I posted the agreed format on #168 and #160 on Dec 8, and listed the server changes needed for #169: a larger size limit, an image field in the database, and saving all recipe fields. I kept building the frontend, since the client-side checks and tests do not depend on the server. Gabriel's server fix merged in PR #179, so the server now accepts images up to 5 MB and saves them with the recipe.

**Final status:** Became an issue

## 6. AI Disclosure

Claude was used to help me my work against the PR5 acceptance criteria and debug the two tests, and draft this file. I wrote and reviewed all code and text.
