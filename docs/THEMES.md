# Themes

Pick a theme from the **Theme** dropdown in the Setup tab. Any theme can be recoloured with *Main colour* and *Background colour*, and nothing else needs to change.

| `butterfly` | `dinosaur` | `floral` | `elegant` |
|---|---|---|---|
| ![](screenshots/kids-birthday-butterfly-top.png) | ![](screenshots/kids-birthday-dinosaur-top.png) | ![](screenshots/bridal-shower-floral-top.png) | ![](screenshots/anniversary-elegant-top.png) |
| **Butterfly & rainbow.** Pastel balloon garland, floating butterflies. Little ones' birthdays. | **Dinosaurs & adventure.** Jungle greens, sunny orange, a friendly long-neck. Kids' parties. | **Floral.** Blush, sage and cream with a soft floral swag. Weddings, showers, brunches. | **Elegant minimal.** Ivory, ink and gold. Dinners, anniversaries, graduations, milestone birthdays. |

---

## Make your own theme

A theme is one small file in `src/themes/`. It sets colours, two fonts, a header decoration (an SVG drawing), and optionally a few floating decorations and emoji.

### 1. Copy an existing theme

Copy `src/themes/floral.gs` to `src/themes/<your-id>.gs`, for example `src/themes/space.gs`. The id is what people pick in the dropdown, so use lowercase letters with no spaces.

```js
var THEMES = THEMES || {};
THEMES.space = {
  name: 'Outer space',
  description: 'Deep navy, stars and a little rocket.',
  fonts: {
    url: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;700;800&display=swap',
    head: "'Baloo 2', sans-serif",          // headings
    body: "'Nunito', system-ui, sans-serif", // everything else
    headWeight: 800,                         // optional
    headUpper: false,                        // optional: UPPERCASE headings
    headSpacing: 'normal'                    // optional: letter-spacing for headings
  },
  colors: {
    bg: '#0f1b3d',        // page background
    card: '#16244f',      // card background
    ink: '#f4f6ff',       // main text
    muted: '#a9b3d6',     // secondary text
    line: '#2a3a70',      // borders
    main: '#ffcc4d',      // buttons, title, highlights
    mainDeep: '#e0a800',  // links, pressed states
    mainSoft: '#2c3766',  // light fill behind main-coloured things
    onMain: '#1a1a1a',    // optional: text ON main-coloured buttons (default white)
    accent: '#8fd3ff',    // eyebrow text, "No" button
    accentSoft: '#1e3166',
    note: '#1e2d5c',      // highlighted note box
    noteLine: '#34478a',
    ok: '#7be0a5',        // "Yes" button, success pills
    okSoft: '#1c3a3a',
    badge: '#ffcc4d',     // optional: badge circle (default = main)
    badgeInk: '#1a1a1a'   // optional: badge text (default white)
  },
  stripe: ['#ffcc4d', '#ff8fa3', '#8fd3ff'],   // the thin gradient bar under the title
  header: '<svg viewBox="0 0 400 110">…</svg>', // full-width decoration at the top
  headerHeight: 110,
  floaters: [],                                 // optional: small SVGs that drift down the page
  emoji: { submit: '🚀', yes: '🪐', no: '😢', done: '🚀' }, // optional; '' for none
  radius: 18,        // card corner radius (px)
  buttonRadius: 999  // 999 = pill buttons, 4 = squarer
};
```

### 2. Draw the header

- Use `viewBox="0 0 400 110"` (or any height), and keep it **simple and flat**. It's stretched to the phone's width.
- Add `preserveAspectRatio="xMidYMin slice"` for a decoration that hugs the top edge, or `"xMidYMax slice"` for one that sits on the content below (like the dinosaur's hills).
- **Floaters** are small square SVGs (`viewBox="0 0 64 64"`). Anything inside `<g class="wing">` gets a gentle flapping animation.
- Don't use pictures of copyrighted characters or brands. Original drawings only.

### 3. Check it locally

Create `examples/my-space-party.json` with `"theme": "space"` (copy any example), then run:

```bash
npm run preview
```

Open `preview/my-space-party-rsvp.html` in your browser. Check:
- [ ] Text is readable on every background (aim for a contrast ratio of 4.5:1 or better).
- [ ] The header looks good on a phone (~390px wide) **and** a laptop.
- [ ] The *Yes* and *No* buttons, the steppers and the done screen all look right.
- [ ] The dashboard (`preview/…-admin.html`, passcode `demo`) is readable.

### 4. Use it

- **Your own copy:** in Apps Script, click **+ → Script**, name it `themes/space`, paste your file, and save. Run **🎉 RSVP Kit → 1. Set up / repair tabs** so `space` appears in the dropdown, then publish a new version.
- **Share it with everyone:** open a pull request that adds `src/themes/<id>.gs`, an example in `examples/`, and a screenshot. Run `npm run bundle` so `dist/` includes it.
