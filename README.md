# PantryPal

PantryPal is a recipe web app. Follow the steps below to download it and run it on your own computer. Instructions are included for both **Windows** and **macOS**.

---

## Step 1: Install the Required Software

Install these three tools before downloading PantryPal.

| Tool | Download | What it's for |
| --- | --- | --- |
| Git | https://git-scm.com/downloads | Downloads the project from GitHub |
| Node.js (LTS version) | https://nodejs.org/en | Runs the app. Comes with npm, which installs the app's packages |
| Visual Studio Code | https://code.visualstudio.com/ | Opens and edits the code |

Run each installer and keep the default options unless you have a reason to change them.

### Open a terminal

**Windows**
1. Press the Windows key.
2. Search for **PowerShell** and open **Windows PowerShell**.

**macOS**
1. Press **Cmd + Space** to open Spotlight.
2. Type **Terminal** and press Enter.

You can also use the terminal built into VS Code on either system: open VS Code and select **Terminal → New Terminal**.

### Check that everything installed

Run each command below and press Enter after each one:

```
git --version
node --version
npm --version
```

Each command should print a version number, for example `git version 2.x.x`, `v22.x.x` and `10.x.x`. Your exact numbers may be different.

If any command says it is "not recognized" or "command not found," reinstall that tool, then close and reopen the terminal.

---

## Step 2: Download PantryPal from GitHub

### 1. Move to the folder where you want to save the project

**Windows**
```
cd "$HOME\Documents"
```

**macOS**
```
cd ~/Documents
```

`cd` means "change directory." It moves the terminal into the folder you name. You can pick a different folder as long as it already exists.

To check which folder you're in, run:

```
pwd
```

### 2. Clone the repository

```
git clone https://github.com/AkshayaPathipati/PantryPal.git
```

This creates a `PantryPal` folder with all the project files.

### 3. Move into the project folder

```
cd PantryPal
```

---

## Step 3: Open PantryPal in Visual Studio Code

From inside the `PantryPal` folder, run:

```
code .
```

This opens the current folder in VS Code.

If that doesn't work, open it manually:
1. Open VS Code and select **File → Open Folder**.
2. Find and select the `PantryPal` folder you just cloned.
3. Click **Select Folder** (Windows) or **Open** (macOS).

You should now see the project files in the Explorer panel on the left.

> **macOS tip:** If `code .` says "command not found," open VS Code, press **Cmd + Shift + P**, type **Shell Command: Install 'code' command in PATH**, and press Enter. Then reopen Terminal.

---

## Step 4: Open the Frontend Folder

In VS Code, open the terminal with **Terminal → New Terminal**. Make sure it's in the main `PantryPal` folder, then run:

```
cd client
```

The `client` folder holds the frontend web app. To confirm you're in the right place, list its contents:

**Windows**
```
dir
```

**macOS**
```
ls
```

You should see `package.json`, `package-lock.json`, `public` and `src`.

---

## Step 5: Install the Frontend Packages

While still inside the `client` folder, run:

```
npm install
```

This reads `package.json` and installs everything the app needs. The first install can take a few minutes.

You may see warnings or vulnerability messages. These don't mean the install failed. Once the terminal prompt comes back, continue to Step 6.

---

## Step 6: Start PantryPal

While still inside the `client` folder, run:

```
npm start
```

When it's ready, the terminal will say the app compiled successfully, and your browser should open to:

```
http://localhost:3000
```

If the browser doesn't open on its own, copy that address into your browser.

Keep the terminal open while you use the app. To stop the app, click in the terminal and press **Ctrl + C**.

---

## Step 7: Verify the App Works

Once PantryPal opens in your browser, go through this checklist:

- [ ] The home page loads without errors.
- [ ] The recipe features are shown on the page.
- [ ] Open the recipe upload page from the app's navigation.
- [ ] Fill in the upload form and confirm each input field lets you type or select.
- [ ] Submit a test recipe.
- [ ] Refresh the page and confirm your test recipe is still there.

If every box checks out, PantryPal is running correctly.

---

## Troubleshooting

## How to Use the New Feature: Recipe Image Upload

You can now attach one photo to a recipe.

1. On the home page, find the **Upload Recipe** section.
2. Fill in the username, recipe name, at least one ingredient, and instructions.
3. Under **Recipe Image (optional)**, click **Choose File** and pick a **JPG or PNG up to 5 MB**. A preview of the image appears below the field.
4. Click **Submit Recipe**. The button changes to **Submitting...** while it saves, so clicking it again won't create a duplicate.
5. Click **Show Submitted Recipes**. Your recipe card shows the photo under **Picture**.

**What happens with a bad file:**
- Not a JPG or PNG: "Please choose a JPG or PNG image."
- Bigger than 5 MB: "Image must be 5 MB or smaller."
- No image at all: that's fine. The recipe still saves without a picture.

---

| Problem | What to try |
| --- | --- |
| `git`, `node` or `npm` is "not recognized" / "command not found" | Reinstall that tool, then close and reopen the terminal. |
| `npm install` fails in PowerShell with "running scripts is disabled on this system" | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, type `Y`, then try again. Or use the VS Code terminal set to Command Prompt. |
| `npm start` says "Missing script" or can't find `package.json` | You're not in the `client` folder. Run `cd client` from the main `PantryPal` folder. |
| The terminal asks to run on another port | Port 3000 is already in use. Type `Y`, then open the address the terminal shows. |
| The page is blank or shows an error | Check the terminal for red error messages, and open the browser console (F12 on Windows, Cmd + Option + I on macOS) to see what failed. |
| A recipe doesn't stay after refreshing | Check the browser console and terminal for errors, then try submitting the recipe again with every field filled in. |
