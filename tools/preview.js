#!/usr/bin/env node
/**
 * RSVP Kit — local preview (no Google account needed).
 *
 *   node tools/preview.js                       → builds every example in examples/
 *   node tools/preview.js examples/my-event.json → builds one
 *
 * Writes preview/<name>-rsvp.html and preview/<name>-admin.html. Open them in a browser.
 * The real server code (src/*.gs) runs here against a fake spreadsheet, so what you see
 * matches what Google will serve. Dashboard passcode in preview: whatever "passcode" is
 * in the example (the bundled examples use "demo").
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'preview');

// ---------- tiny stand-ins for Google services ----------
function formatDate(date, tz, pattern) {
  const parts = {};
  new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })
    .formatToParts(date).forEach(p => { parts[p.type] = p.value; });
  const mNum = new Intl.DateTimeFormat('en-US', { timeZone: tz, month: '2-digit' }).format(date);
  const dNum = new Intl.DateTimeFormat('en-US', { timeZone: tz, day: '2-digit' }).format(date);
  return pattern.replace(/yyyy|MMMM|MMM|MM|dd|d|EEEE|EEE/g, t => ({
    yyyy: parts.year, MMMM: parts.month, MMM: parts.month.slice(0, 3), MM: mNum, dd: dNum, d: String(+dNum),
    EEEE: parts.weekday, EEE: parts.weekday.slice(0, 3)
  })[t]);
}

function makeContext(example) {
  const tz = example.timezone || 'America/New_York';
  const ctx = {
    console, JSON, Math, Date, Object, String, Number, Array, RegExp, encodeURIComponent,
    Utilities: { formatDate, getUuid: () => Math.random().toString(16).slice(2) + '00000000' },
    Session: { getScriptTimeZone: () => tz, getEffectiveUser: () => ({ getEmail: () => 'host@example.com' }) },
    ScriptApp: { getService: () => ({ getUrl: () => 'https://script.google.com/macros/s/YOUR-APP-ID/exec' }) },
    CacheService: { getScriptCache: () => ({ get: () => null, put: () => {} }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    MailApp: { sendEmail: () => {} },
    HtmlService: {}
  };
  vm.createContext(ctx);
  const load = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  load(path.join(SRC, 'Config.gs'));
  load(path.join(SRC, 'Themes.gs'));
  fs.readdirSync(path.join(SRC, 'themes')).filter(f => f.endsWith('.gs')).forEach(f => load(path.join(SRC, 'themes', f)));
  load(path.join(SRC, 'Code.gs'));

  // Fake "Setup" tab built from the example (missing keys fall back to the defaults in Config.gs)
  const rows = [];
  vm.runInContext('SETTINGS', ctx).forEach(s => {
    if (s.section) return;
    let v = example.hasOwnProperty(s.key) ? example[s.key] : s.def;
    let shown = v == null ? '' : String(v);
    if (s.type === 'date' && v) { const [y, m, d] = String(v).split('-').map(Number); v = new Date(Date.UTC(y, m - 1, d, 12)); }
    if (s.type === 'time' && v && /^\d{1,2}:\d{2}$/.test(String(v))) {
      const [h, mi] = String(v).split(':').map(Number); shown = ((h % 12) || 12) + ':' + String(mi).padStart(2, '0') + (h < 12 ? ' AM' : ' PM');
    }
    rows.push([s.label, v == null ? '' : v, '', s.key, shown]);
  });
  const setupSheet = {
    getLastRow: () => rows.length + 1,
    getRange: () => ({ getValues: () => rows.map(r => r.slice(0, 4)), getDisplayValues: () => rows.map(r => [r[0], r[4], r[2], r[3]]) })
  };
  ctx.SpreadsheetApp = {
    getActiveSpreadsheet: () => ({ getSheetByName: n => (n === 'Setup' ? setupSheet : null), getSpreadsheetTimeZone: () => tz, getUrl: () => '#' })
  };
  const guests = (example._demoGuests || []).map((g, i) => Object.assign(
    { id: 'demo' + i, email: '', kidsNames: '', dietary: '', message: '', a1: '', a2: '', a3: '', linkDone: false, lastReminded: '',
      submitted: new Date().toISOString(), updated: new Date().toISOString() }, g));
  ctx.readAll_ = () => guests;
  return ctx;
}

function render(file, vars, extraHead) {
  let html = fs.readFileSync(path.join(SRC, file), 'utf8');
  html = html.replace('<?= fontsUrl ?>', vars.fontsUrl.replace(/&/g, '&amp;'))
             .replace('<?!= css ?>', vars.css)
             .replace('<?!= boot ?>', vars.boot);
  if (extraHead) html = html.replace('</head>', extraHead + '\n</head>');
  return html;
}

function build(exampleFile) {
  const example = JSON.parse(fs.readFileSync(exampleFile, 'utf8'));
  const ctx = makeContext(example);
  const run = code => vm.runInContext(code, ctx);
  const cfg = run('getConfig_()');
  const theme = run('getThemeById_(getConfig_().theme)');
  const css = run('themeCss_(getThemeById_(getConfig_().theme), getConfig_())');
  const boot = run('safeJson_(publicBoot_(getConfig_(), getThemeById_(getConfig_().theme)))');
  const adminBoot = run('safeJson_({ title: getConfig_().title, theme: { name: getThemeById_(getConfig_().theme).name } })');
  const adminData = run('adminLoad(getConfig_().passcode)');

  const name = path.basename(exampleFile, '.json');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, name + '-rsvp.html'), render('Rsvp.html', { fontsUrl: theme.fonts.url, css, boot }));
  fs.writeFileSync(path.join(OUT, name + '-admin.html'), render('Admin.html', { fontsUrl: theme.fonts.url, css, boot: adminBoot },
    '<script>window.PREVIEW_ADMIN = ' + JSON.stringify({ event: adminData.event, guests: adminData.guests }) + ';</script>'));
  console.log('✓ ' + name + '  (' + theme.name + ', ' + cfg.title + ')');
}

module.exports = { makeContext, build };

if (require.main === module) {
  const args = process.argv.slice(2);
  const files = args.length ? args : fs.readdirSync(path.join(ROOT, 'examples')).filter(f => f.endsWith('.json')).map(f => path.join(ROOT, 'examples', f));
  files.forEach(build);
  console.log('\nOpen the files in ./preview in your browser. Dashboard passcode in preview mode: "demo".');
}
