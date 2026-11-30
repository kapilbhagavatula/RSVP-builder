# 🎉 RSVP Kit

**Free, good-looking RSVP pages for any event, built in under an hour, with no coding and no server.**

You fill in one tab of a Google Sheet (what the event is, when, where, which theme). RSVP Kit then gives you:

- a **mobile-friendly invitation page** where guests RSVP with how many adults and kids are coming,
- a **private host dashboard** with live headcounts, a guest list, and text-message reminders,
- an **email alert** every time someone replies,
- a **Google Sheet** holding every reply, which you can sort, filter and share.

It runs on your own Google account using Google Apps Script. It's free, and your guests' details never leave your Google Drive.

![Four themes: butterfly & rainbow, dinosaurs, floral, elegant](docs/screenshots/themes.png)

---

## What you can do with it

| | |
|---|---|
| 🎨 **4 themes** | Butterfly & rainbow · Dinosaurs & adventure · Floral · Elegant minimal. You can also set your own main and background colours, or [add a theme](docs/THEMES.md). |
| 🎂 **Any occasion** | Birthdays, baby and bridal showers, weddings, graduations, anniversaries, dinners, reunions… |
| 👨‍👩‍👧 **Flexible headcount** | Count adults and kids separately, or count total guests only. Set a maximum party size and an overall capacity. |
| ❓ **Your questions** | Turn on email, kids' names, allergies or diet, and a note for the host, plus up to 3 questions of your own. |
| 🔗 **Action link** | Waiver, registry, payment, sign-up sheet… Guests see it after they RSVP, and you track who's done it and send reminders. |
| ⏰ **Deadline** | The form closes automatically after your RSVP-by date. |
| ✏️ **Change of plans** | Guests can come back and update their reply. A family is matched by phone number, so they're never counted twice. |
| 📅 **Add to calendar** | Guests get an "Add to Google Calendar" button with all the details filled in. |
| 🔒 **Private dashboard** | Protected by a passcode that's checked on the server, with a lockout after repeated wrong guesses. |

| Guest page | After RSVP | Host dashboard |
|---|---|---|
| ![](docs/screenshots/kids-birthday-butterfly-full.png) | ![](docs/screenshots/kids-birthday-butterfly-done.png) | ![](docs/screenshots/kids-birthday-butterfly-admin.png) |

---

## Quick start (about 30 minutes)

> Full step-by-step instructions, with troubleshooting, are in **[docs/SETUP.md](docs/SETUP.md)**.

> 📌 **A one-click "Make a copy" template is coming soon.** Until then, install by pasting 3 files, as in step 1. It's a one-time job of about 10 minutes.

**1. Install the code.**
- Create a new Google Sheet at [sheets.new](https://sheets.new), then click **Extensions → Apps Script**.
- Replace everything in **Code.gs** with the contents of [`dist/RSVPKit.gs`](dist/RSVPKit.gs).
- Add an HTML file named exactly **`Rsvp`** containing [`dist/Rsvp.html`](dist/Rsvp.html), and another named **`Admin`** containing [`dist/Admin.html`](dist/Admin.html).
- Save, choose **`setup`** in the function dropdown, click **▶ Run**, and approve the permissions. Google says the app is "unverified"; click **Advanced → Go to … (unsafe) → Allow**. It's your own script.
- Reload the Sheet. You'll see a **Setup** tab, an **RSVPs** tab and a **🎉 RSVP Kit** menu.

**2. Fill in the `Setup` tab.** Type your event details into column B. Every row has help text, and dropdowns handle the theme and the Yes/No choices. Change the **passcode**.

**3. Check it.** Click **🎉 RSVP Kit → 2. Check my settings** and fix anything it reports.

**4. Publish it.** Open **Extensions → Apps Script → Deploy → New deployment**. Choose the type **Web app**, set *Execute as* to **Me** and *Who has access* to **Anyone**, then click **Deploy**.

**5. Get your links.** Back in the Sheet, click **🎉 RSVP Kit → Show my links**:
- **Guest link**: send this to everyone.
- **Dashboard link** (the same link ending in `?page=admin`): keep this private.

**6. Send it.** In your dashboard, open **Invite message**, then **Copy** or **Share on WhatsApp**.

> ✋ **Changed something in the Setup tab later?** Changes show up immediately. Only code changes need a new version (**Deploy → Manage deployments → ✏️ → New version**).

---

## Docs

| | |
|---|---|
| **[Setup guide](docs/SETUP.md)** | Step by step, including manual install and troubleshooting |
| **[Customizing](docs/CUSTOMIZE.md)** | Every setting in the Setup tab, with recipes for common events |
| **[Themes](docs/THEMES.md)** | Previews of every theme, and how to make your own |
| **[How it works](docs/ARCHITECTURE.md)** | Architecture, data flow, security model |
| **[Maintainer notes](docs/MAINTAINER.md)** | Publishing the template, releasing new versions |

## Privacy & security

- Everything lives in **your** Google account: the Sheet, the script and the emails. RSVP Kit has no servers and does no tracking.
- Guests can only **submit their own RSVP**. They can't see anyone else's details.
- Every dashboard action checks the passcode **on the server**. After 20 wrong attempts, the dashboard locks for 10 minutes.
- Don't share your Sheet or script with anyone you wouldn't trust with the guest list.

## Limits

- Free Google accounts can send about **100 alert emails a day**, which is plenty for most events. Type `off` in *Email alerts to* if you don't want them.
- Google shows a small *"This application was created by a Google Apps Script user"* line at the top of the page. It can't be removed on free accounts.
- RSVP Kit doesn't send texts by itself. **Remind** opens your phone's messaging app with the message already written.

## Try it without Google (for developers)

```bash
npm run preview        # renders every example in examples/ to ./preview using the real server code
npm run bundle         # builds dist/RSVPKit.gs for copy-paste installs
```

Open `preview/*-rsvp.html` in a browser. The dashboard passcode in preview mode is `demo`.
To work on the code with [clasp](https://github.com/google/clasp), copy `.clasp.json.example` to `.clasp.json`, add your script ID, and run `npm run push`.

## Contributing

New themes are the easiest and most welcome contribution. See [docs/THEMES.md](docs/THEMES.md). For bigger changes, please open an issue first.

## License

[MIT](LICENSE). Use it for your own events, fork it, remix it.

*RSVP Kit started as a homemade RSVP page for a 4th birthday party and grew into a kit anyone can use.* 🦋
