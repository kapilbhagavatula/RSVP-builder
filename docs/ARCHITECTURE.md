# How RSVP Kit works

RSVP Kit is a **Google Apps Script web app bound to a Google Sheet**. Google hosts the code and runs it as you, and the Sheet acts as both the settings store and the database. There's no other server.

```mermaid
flowchart TB
    guest["📱 Guest's phone<br/>Rsvp.html"]
    host["📱 Your phone<br/>Admin.html"]

    subgraph gas["Google Apps Script (runs as you)"]
        doGet["doGet<br/>serves pages"]
        submit["submitRsvp<br/>validate + save"]
        admin["admin*<br/>passcode-checked"]
        notify["notifyHost_<br/>alert email"]
        config["getConfig_ + themes<br/>reads Setup tab"]
    end

    subgraph sheet["Your Google Sheet"]
        setup[("Setup tab<br/>event settings")]
        rsvps[("RSVPs tab<br/>one row per family")]
    end

    gmail["✉️ Gmail → your inbox"]

    guest -->|open link| doGet
    guest -->|google.script.run| submit
    host <-->|google.script.run + passcode| admin
    doGet --> config
    submit --> config
    config --> setup
    submit --> rsvps
    admin <--> rsvps
    submit --> notify --> gmail
```

## Files

| File | What it does |
|---|---|
| `src/Config.gs` | The **settings schema** (every row of the Setup tab), `setup()` which builds and repairs the tabs, `getConfig_()` which reads and cleans the settings, and the **🎉 RSVP Kit** menu. |
| `src/Themes.gs` | The theme registry, colour helpers, and `themeCss_()`, which turns a theme into CSS variables. |
| `src/themes/*.gs` | One file per theme: colours, fonts, header SVG, floaters, emoji. |
| `src/Code.gs` | `doGet` (routing), `submitRsvp` (guest writes), `admin*` (dashboard API), `notifyHost_` (email), and the RSVPs sheet helpers. |
| `src/Rsvp.html` | The guest page. It renders entirely from a small `BOOT` JSON object and the theme's CSS variables. |
| `src/Admin.html` | The host dashboard: passcode gate, stats, guest list, reminders, edit sheet. |
| `tools/preview.js` | Runs the **real** server code in Node against a fake spreadsheet, so you can preview pages without Google. |
| `tools/bundle.js` | Combines all `.gs` files into `dist/RSVPKit.gs` for copy-paste installs. |

## Request flow

**Opening the guest page**
1. The guest opens the link, which runs `doGet()`.
2. `getConfig_()` reads the Setup tab. Dates and times are read as displayed text, to avoid a Google Sheets quirk with time zones before 1900.
3. `publicBoot_()` builds a JSON object containing **only public information**: event details, form options and theme decoration. The passcode, alert emails and guest list are never included.
4. The template injects the theme CSS, Google Fonts link and boot JSON. The JSON is escaped so it's safe inside a `<script>` tag.
5. The browser builds the page from that JSON. All user-provided text is inserted with `textContent`, never as HTML.

**Submitting an RSVP**
1. The page checks the inputs, then calls `google.script.run.submitRsvp(data)`.
2. The server checks everything again: required name, a phone number (7+ digits), a valid email if one is asked for, party size, the deadline and the capacity. It also strips `<` and `>` and limits text lengths.
3. A **script lock** makes simultaneous submissions take turns.
4. The family is matched by the **last 10 digits of their phone number**. A match updates the existing row (keeping its ID, original submission time and "done" status); otherwise a new row is added.
5. `notifyHost_()` emails the host, inside its own `try/catch`, so an email problem never blocks an RSVP.

**Dashboard**
1. `?page=admin` serves `Admin.html` with no data in it.
2. Every call (`adminLoad`, `adminSave`, `adminSetField`, `adminDelete`) passes the passcode, and `check_()` verifies it **on the server** first.
3. Wrong passcodes are counted in `CacheService`. After 20 failures, the dashboard locks for 10 minutes.
4. The passcode is remembered in the host's browser (`localStorage`) until they tap **Lock dashboard**.

## Security model

| Who | Can do | Can't do |
|---|---|---|
| Anyone with the guest link | Load public event info; create or update **their own** RSVP (by phone number) | Read other guests' details, delete anything, change the "done" status |
| Anyone with the passcode | Everything in the dashboard | Change settings or code (that needs Sheet/script access) |
| People you share the Sheet with | Everything, including seeing the passcode | — |

The passcode is a shared secret, not a full login. That's appropriate for event guest lists, but choose 8+ characters and don't reuse an important password.

## Data

**RSVPs tab columns** (don't reorder them; adding your own columns to the right is fine):
`ID, Submitted, Updated, Name, Phone, Email, Attending, Adults, Kids, Total, Kids names, Dietary, Message, Answer 1–3, Link done, Last reminded`

In *Total guests only* mode, the guest count is stored in **Adults** and **Kids** is 0.
