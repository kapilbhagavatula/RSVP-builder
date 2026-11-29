# Customizing your RSVP page

Everything is set in the **Setup** tab of your Google Sheet. You don't need to touch code.
Changes appear the next time someone loads the page; there's nothing to redeploy.

- [Recipes for common events](#recipes)
- [All settings](#all-settings)
- [Tips](#tips)

## Recipes

These are made-up examples. The matching files in [`examples/`](../examples) show every value.

**Kid's birthday at a play venue** ([`kids-birthday-butterfly.json`](../examples/kids-birthday-butterfly.json))
- Theme `butterfly` or `dinosaur`. *How to count guests*: **Adults and kids**. *Ask for kids' names?* **Yes**.
- *Highlighted note*: the venue's fixed timings. *Good-to-know*: "Socks required", "Nut-free venue".
- *Action link*: the venue's waiver URL. Set *Track who completed it?* to **Yes** and the short name to **Waiver**, so your dashboard shows who still needs to sign, with a **Remind** button.

**Bridal or baby shower** ([`bridal-shower-floral.json`](../examples/bridal-shower-floral.json))
- Theme `floral`. *How to count guests*: **Total guests only**. *Max guests per reply*: `2`–`4`.
- *Ask for email?* **Yes**. *Ask about allergies / diet?* **Yes**. *Note question*: "Advice for the bride".
- *Action link*: your registry. Set *Track who completed it?* to **No**.
- *Highlighted note*: "Shhh — it's a surprise! Please arrive by 11:15."

**Anniversary or formal dinner** ([`anniversary-elegant.json`](../examples/anniversary-elegant.json))
- Theme `elegant`. Small line above the title: "You are cordially invited". Subtitle: the couple's names, with no badge.
- *Max total guests*: the venue's capacity. *RSVP deadline*: two to three weeks before the event.
- *Highlighted note*: the dress code.

**Wedding**
- Theme `floral` or `elegant`. Total guests only. *Max guests per reply*: `2`, so guests can only bring the plus-one you've allowed.
- Custom questions: "Meal choice: chicken, fish or vegetarian?", "Song request?". Turn on *Ask about allergies / diet?*.
- *Action link*: the hotel block or registry.

**Graduation, housewarming, reunion, holiday party**
- Theme `elegant` (or `dinosaur` for a kids' camp-out). Badge: the class year, for example `’27`. Turn on custom questions as needed.

## All settings

### 1 · The event

| Setting | Type | Example / default | What it does |
|---|---|---|---|
| **Occasion** | Dropdown | `Birthday`<br>Options: Birthday, Baby shower, Bridal shower, Wedding, Engagement, Graduation, Anniversary, Housewarming, Dinner party, Holiday party, Reunion, Other | The kind of event. Shown in your dashboard and alert emails. |
| **Small line above title** | Text | `You're invited to` | Short line shown above the big title. |
| **Event title** | Text | `Maya's Birthday Party` | The big headline. e.g. "Sam & Alex's Wedding". |
| **Subtitle** | Text | `She's turning` | Optional line under the title. |
| **Badge (age / number)** | Text | `5` | Optional. Shown in a circle after the subtitle (e.g. an age). Keep it 1–3 characters. |
| **Hosted by** | Text | `The Rivera family` | Your name(s). Used in reminder messages and the footer. |
| **Welcome message** | Text (multi-line) | `Come celebrate with games, cake and lots of fun!` | Optional short paragraph under the event details. |

### 2 · When & where

| Setting | Type | Example / default | What it does |
|---|---|---|---|
| **Date** | Date | `2026-12-12` | Pick a date (double-click the cell). |
| **Start time** | Time | `15:00` | e.g. 3:00 PM |
| **End time** | Time | `17:00` | Optional. e.g. 5:00 PM |
| **Venue name** | Text | `Rainbow Play Café` | Where it is. |
| **Venue address** | Text (multi-line) | `123 Sample Street, Springfield, ST 00000` | Full address. A "Get directions" link is made from this. |
| **Highlighted note — title** | Text | `A gentle note on timing` | Optional boxed note (e.g. punctuality, parking, dress code). Leave blank to hide. |
| **Highlighted note — text** | Text (multi-line) | `The venue's timings are fixed, so we'll start and end right on time. We'd be grateful if you could arrive a few minutes early!` |  |
| **Good-to-know list** | Text (multi-line) | `Socks required for kids and grown-ups ⏎ The venue is nut-free` | Optional. One item per line (Ctrl/Cmd+Enter for a new line in a cell). |

### 3 · Look & feel

| Setting | Type | Example / default | What it does |
|---|---|---|---|
| **Theme** | Dropdown | `butterfly` | Pick from the dropdown. See docs/THEMES.md for previews. |
| **Main colour (optional)** | Hex colour | _(blank)_ | Override the theme's button/heading colour. Hex code like #E0789A. Blank = theme default. |
| **Background colour (optional)** | Hex colour | _(blank)_ | Hex code. Blank = theme default. |

### 4 · The RSVP form

| Setting | Type | Example / default | What it does |
|---|---|---|---|
| **How to count guests** | Dropdown | `Adults and kids`<br>Options: Adults and kids, Total guests only | "Adults and kids" asks for both separately. |
| **Max guests per reply** | Number | `10` | Largest number one family can enter. |
| **Ask for email?** | Yes / No | `No` | Phone is always asked (it identifies each family). |
| **Ask for kids' names?** | Yes / No | `Yes` | Only shown in "Adults and kids" mode. |
| **Ask about allergies / diet?** | Yes / No | `No` |  |
| **Ask for a note?** | Yes / No | `Yes` |  |
| **Note question** | Text | `A note for Maya` | Label for the note box. |
| **Custom question 1** | Text | _(blank)_ | Optional. e.g. "Any song requests?" Blank = off. |
| **Custom question 2** | Text | _(blank)_ | Optional. |
| **Custom question 3** | Text | _(blank)_ | Optional. |
| **RSVP deadline (optional)** | Date | _(blank)_ | After this date the form closes. Blank = always open. |
| **Max total guests (optional)** | Number | _(blank)_ | Stops new "Yes" replies once this many people are coming. Blank = no limit. |

### 5 · Action link (waiver, registry, payment…)

| Setting | Type | Example / default | What it does |
|---|---|---|---|
| **Link URL** | Text | `https://example.com/waiver` | Optional link guests should open after saying Yes. Blank = off. |
| **Button text** | Text | `Sign the waiver` | e.g. "Sign the waiver", "View our registry". |
| **Why they need it** | Text | `Each child needs a signed waiver before playing.` | Shown next to the button. |
| **Track who completed it?** | Yes / No | `Yes` | Adds a "done" checkbox and reminders in your dashboard. |
| **Short name for this step** | Text | `Waiver` | One or two words for the dashboard, e.g. "Waiver", "Payment". Shows as "Waiver pending" / "Waiver done". |

### 6 · Host settings (private)

| Setting | Type | Example / default | What it does |
|---|---|---|---|
| **Dashboard passcode** | Text | `change-me` | CHANGE THIS. Needed to open your dashboard. 8+ characters. |
| **Email alerts to** | Text | _(blank)_ | Blank = your Google account. Several: a@x.com,b@y.com. Type "off" to turn alerts off. |
| **Time zone (optional)** | Text | _(blank)_ | e.g. America/New_York. Blank = this spreadsheet's time zone. |

## Tips

- **Badge** looks best with 1–3 characters: an age (`5`), a year (`’27`), or an emoji (`🎓`).
- **Colours:** use a hex code like `#E0789A`. Pick colours at [htmlcolorcodes.com](https://htmlcolorcodes.com). The theme derives darker and lighter shades from your main colour automatically.
- **New lines inside a cell:** press **Ctrl+Enter** (or **Cmd+Enter** on a Mac).
- **Phone numbers identify each family.** If someone RSVPs again with the same number, their earlier reply is updated instead of added twice.
- **Repair the Setup tab:** if you delete rows by accident, run **🎉 RSVP Kit → 1. Set up / repair tabs**. It rebuilds the tab and keeps your values.
- **The RSVPs tab is yours.** You can sort it, filter it, add notes in columns to the right of *Last reminded*, or share a copy. Don't rename or reorder the existing columns.
- **Several events?** Make one copy of the template per event. Each copy has its own links, dashboard and passcode.
