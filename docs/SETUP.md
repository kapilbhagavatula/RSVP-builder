# Setup guide

You need a Google account and a computer for the one-time setup. A phone browser works but is fiddly. After setup, you can do everything (sharing, checking RSVPs, sending reminders) from your phone.

**Time:** about 20 minutes with Option A, or about 30 with Option B.

- [Option A: Copy the template (recommended)](#option-a--copy-the-template-recommended)
- [Option B: Manual install (3 files)](#option-b--manual-install-3-files)
- [Publish the web app](#publish-the-web-app)
- [Test before you send](#test-before-you-send)
- [Troubleshooting](#troubleshooting)

---

## Option A: Copy the template (recommended)

1. Open **[the RSVP Kit template](https://docs.google.com/spreadsheets/d/YOUR_TEMPLATE_ID/copy)** and click **Make a copy**.
   The copy comes with all the code; you don't paste anything.
2. Rename your copy, for example *"Maya's party RSVPs"*.
3. Wait a few seconds for the **🎉 RSVP Kit** menu to appear at the top, next to *Help*. If it doesn't appear, reload the page.
4. Open the **Setup** tab and fill in **column B ("Your value")**:
   - Every row has help text in column C.
   - **Date:** double-click the cell to get a date picker.
   - **Times:** type them like `3:00 PM`.
   - **Multi-line cells** (such as *Good-to-know list*): press **Ctrl+Enter** (or **Cmd+Enter** on a Mac) for a new line inside the cell.
   - Change the **Dashboard passcode** to something only you know (8+ characters).
   - Don't need the action link? Clear the **Link URL** cell.
   - Every setting is explained in **[CUSTOMIZE.md](CUSTOMIZE.md)**.
5. Click **🎉 RSVP Kit → 2. Check my settings**.
   - The first time, Google asks you to authorize the script. Click **Continue**, choose your account, then **Advanced → Go to RSVP Kit (unsafe) → Allow**.
   - "Unsafe" only means Google hasn't reviewed this script. It's your own copy, running in your account.
   - The permissions it asks for: view and manage this spreadsheet, send email as you (for alerts), and run as a web app.
6. Fix anything the check reports, then continue to **[Publish the web app](#publish-the-web-app)**.

## Option B: Manual install (3 files)

Use this if the template link isn't available, or you want to start from your own Sheet.

1. Create a new Google Sheet at **[sheets.new](https://sheets.new)** and give it a name.
2. Click **Extensions → Apps Script**. A code editor opens in a new tab.
3. Click **Code.gs**, delete everything in it, and paste in the entire contents of **[`dist/RSVPKit.gs`](../dist/RSVPKit.gs)**.
4. Click **+ (next to Files) → HTML**, name it exactly **`Rsvp`** (no ".html"), delete its contents, and paste in **[`dist/Rsvp.html`](../dist/Rsvp.html)**.
5. Do the same again with the name **`Admin`** and **[`dist/Admin.html`](../dist/Admin.html)**.
6. Click **💾 Save**.
7. In the function dropdown at the top of the editor, choose **`setup`** and click **▶ Run**. Authorize the script as described in Option A, step 5.
8. Go back to your Sheet. You now have a **Setup** tab and an **RSVPs** tab. Reload the Sheet to see the **🎉 RSVP Kit** menu.
9. Follow Option A from **step 4**.

## Publish the web app

1. In the Sheet, click **Extensions → Apps Script**.
2. Click **Deploy** (top right) **→ New deployment**.
3. Click the **⚙️ gear** next to *Select type* and choose **Web app**.
4. Fill in:
   - **Description:** `v1`
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**. Guests can't RSVP without this.
5. Click **Deploy** (and **Authorize access** if asked).
6. Back in the Sheet, click **🎉 RSVP Kit → Show my links** to copy:
   - **Guest link:** the one you send out.
   - **Dashboard link:** the same link with `?page=admin` on the end. Bookmark it and keep it private.

> **Do I need to redeploy when I change settings?** No. Setup tab changes show up immediately; just reload the page.
> Redeploy only when you **change code** (for example, adding a theme or updating to a new RSVP Kit version):
> **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Your links stay the same.

## Test before you send

1. Open the **guest link** on your phone and send a test RSVP.
2. Check that the **alert email** arrived.
3. Open the **dashboard link**, enter your passcode, and check the test RSVP is there.
4. Delete it: **Edit → Delete this RSVP** (tap twice).
5. Send the invite from **📨 Send the invite → Copy message** or **Share on WhatsApp**.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **No 🎉 RSVP Kit menu** | Reload the Sheet. With Option B, run `setup` once from the editor first. |
| **"You do not have permission to call MailApp.sendEmail"** | Click **🎉 RSVP Kit → Send a test alert email** and approve the permission. If no permission box appears: go to [myaccount.google.com/connections](https://myaccount.google.com/connections), remove the script's access, and try again. Then publish a new version. |
| **The dashboard link shows the guest page** | The HTML file must be named exactly `Admin`, and the link must end in `?page=admin`. |
| **"Set your own passcode in the Setup tab first"** | The passcode is still `change-me`. Change it in the Setup tab. |
| **Guests see "Sorry, unable to open the file"** | Under *Who has access*, the deployment must say **Anyone**, not "Anyone with a Google account". |
| **The page shows old details** | Reload. If you changed code, publish a new version (see above). |
| **The time is an hour off in the calendar invite** | Set **Time zone** in the Setup tab, for example `America/Chicago`, or set the Sheet's time zone under **File → Settings**. |
| **The form says RSVPs are closed** | The *RSVP deadline* has passed. Clear it or move it later. |
| **"Sorry, this event is full"** | The *Max total guests* limit has been reached. Raise it or clear it. |
| **The phone number column shows numbers like 5.55E+09** | Don't change that column's format. RSVP Kit stores phone numbers as text. |

Still stuck? Open an issue with the error text from **Apps Script → Executions** (the ☰ list icon on the left).
