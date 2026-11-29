/**
 * RSVP Kit — Config.gs
 * Everything about the event lives in the "Setup" tab of the Google Sheet.
 * This file defines what goes in that tab, builds it, and reads it.
 */

var SETUP_SHEET = 'Setup';
var RSVP_SHEET = 'RSVPs';

// Every setting shown in the Setup tab, in order.
// type: text | long | date | time | yesno | number | choice | theme | color
var SETTINGS = [
  { section: '1 · The event' },
  { key: 'occasion',     label: 'Occasion',            type: 'choice', def: 'Birthday',
    options: ['Birthday', 'Baby shower', 'Bridal shower', 'Wedding', 'Engagement', 'Graduation', 'Anniversary', 'Housewarming', 'Dinner party', 'Holiday party', 'Reunion', 'Other'],
    help: 'The kind of event. Shown in your dashboard and alert emails.' },
  { key: 'eyebrow',      label: 'Small line above title', type: 'text', def: "You're invited to",
    help: 'Short line shown above the big title.' },
  { key: 'title',        label: 'Event title',         type: 'text', def: "Maya's Birthday Party",
    help: 'The big headline. e.g. "Sam & Alex\'s Wedding".' },
  { key: 'subtitle',     label: 'Subtitle',            type: 'text', def: "She's turning",
    help: 'Optional line under the title.' },
  { key: 'badge',        label: 'Badge (age / number)',type: 'text', def: '5',
    help: 'Optional. Shown in a circle after the subtitle (e.g. an age). Keep it 1–3 characters.' },
  { key: 'host',         label: 'Hosted by',           type: 'text', def: 'The Rivera family',
    help: 'Your name(s). Used in reminder messages and the footer.' },
  { key: 'intro',        label: 'Welcome message',     type: 'long', def: 'Come celebrate with games, cake and lots of fun!',
    help: 'Optional short paragraph under the event details.' },

  { section: '2 · When & where' },
  { key: 'date',         label: 'Date',                type: 'date', def: '2026-12-12',
    help: 'Pick a date (double-click the cell).' },
  { key: 'start',        label: 'Start time',          type: 'time', def: '15:00',
    help: 'e.g. 3:00 PM' },
  { key: 'end',          label: 'End time',            type: 'time', def: '17:00',
    help: 'Optional. e.g. 5:00 PM' },
  { key: 'venue',        label: 'Venue name',          type: 'text', def: 'Rainbow Play Café',
    help: 'Where it is.' },
  { key: 'address',      label: 'Venue address',       type: 'long', def: '123 Sample Street, Springfield, ST 00000',
    help: 'Full address. A "Get directions" link is made from this.' },
  { key: 'note_title',   label: 'Highlighted note — title', type: 'text', def: 'A gentle note on timing',
    help: 'Optional boxed note (e.g. punctuality, parking, dress code). Leave blank to hide.' },
  { key: 'note_text',    label: 'Highlighted note — text',  type: 'long', def: "The venue's timings are fixed, so we'll start and end right on time. We'd be grateful if you could arrive a few minutes early!",
    help: '' },
  { key: 'good_to_know', label: 'Good-to-know list',   type: 'long', def: 'Socks required for kids and grown-ups\nThe venue is nut-free',
    help: 'Optional. One item per line (Ctrl/Cmd+Enter for a new line in a cell).' },

  { section: '3 · Look & feel' },
  { key: 'theme',        label: 'Theme',               type: 'theme', def: 'butterfly',
    help: 'Pick from the dropdown. See docs/THEMES.md for previews.' },
  { key: 'color_main',   label: 'Main colour (optional)', type: 'color', def: '',
    help: 'Override the theme\'s button/heading colour. Hex code like #E0789A. Blank = theme default.' },
  { key: 'color_bg',     label: 'Background colour (optional)', type: 'color', def: '',
    help: 'Hex code. Blank = theme default.' },

  { section: '4 · The RSVP form' },
  { key: 'count_mode',   label: 'How to count guests', type: 'choice', def: 'Adults and kids',
    options: ['Adults and kids', 'Total guests only'],
    help: '"Adults and kids" asks for both separately.' },
  { key: 'max_party',    label: 'Max guests per reply',type: 'number', def: 10,
    help: 'Largest number one family can enter.' },
  { key: 'ask_email',    label: 'Ask for email?',      type: 'yesno', def: 'No',  help: 'Phone is always asked (it identifies each family).' },
  { key: 'ask_kids_names', label: "Ask for kids' names?", type: 'yesno', def: 'Yes', help: 'Only shown in "Adults and kids" mode.' },
  { key: 'ask_dietary',  label: 'Ask about allergies / diet?', type: 'yesno', def: 'No', help: '' },
  { key: 'ask_message',  label: 'Ask for a note?',     type: 'yesno', def: 'Yes', help: '' },
  { key: 'message_label',label: 'Note question',       type: 'text', def: 'A note for Maya', help: 'Label for the note box.' },
  { key: 'q1',           label: 'Custom question 1',   type: 'text', def: '', help: 'Optional. e.g. "Any song requests?" Blank = off.' },
  { key: 'q2',           label: 'Custom question 2',   type: 'text', def: '', help: 'Optional.' },
  { key: 'q3',           label: 'Custom question 3',   type: 'text', def: '', help: 'Optional.' },
  { key: 'deadline',     label: 'RSVP deadline (optional)', type: 'date', def: '',
    help: 'After this date the form closes. Blank = always open.' },
  { key: 'capacity',     label: 'Max total guests (optional)', type: 'number', def: '',
    help: 'Stops new "Yes" replies once this many people are coming. Blank = no limit.' },

  { section: '5 · Action link (waiver, registry, payment…)' },
  { key: 'link_url',     label: 'Link URL',            type: 'text', def: 'https://example.com/waiver',
    help: 'Optional link guests should open after saying Yes. Blank = off.' },
  { key: 'link_label',   label: 'Button text',         type: 'text', def: 'Sign the waiver',
    help: 'e.g. "Sign the waiver", "View our registry".' },
  { key: 'link_note',    label: 'Why they need it',    type: 'text', def: 'Each child needs a signed waiver before playing.',
    help: 'Shown next to the button.' },
  { key: 'link_track',   label: 'Track who completed it?', type: 'yesno', def: 'Yes',
    help: 'Adds a "done" checkbox and reminders in your dashboard.' },
  { key: 'link_done_label', label: 'Short name for this step', type: 'text', def: 'Waiver',
    help: 'One or two words for the dashboard, e.g. "Waiver", "Payment". Shows as "Waiver pending" / "Waiver done".' },

  { section: '6 · Host settings (private)' },
  { key: 'passcode',     label: 'Dashboard passcode',  type: 'text', def: 'change-me',
    help: 'CHANGE THIS. Needed to open your dashboard. 8+ characters.' },
  { key: 'alert_emails', label: 'Email alerts to',     type: 'text', def: '',
    help: 'Blank = your Google account. Several: a@x.com,b@y.com. Type "off" to turn alerts off.' },
  { key: 'timezone',     label: 'Time zone (optional)', type: 'text', def: '',
    help: 'e.g. America/New_York. Blank = this spreadsheet\'s time zone.' }
];

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
function onOpen() {
  SpreadsheetApp.getUi().createMenu('🎉 RSVP Kit')
    .addItem('1. Set up / repair tabs', 'setup')
    .addItem('2. Check my settings', 'checkSettings')
    .addItem('Send a test alert email', 'testEmail')
    .addItem('Show my links', 'showLinks')
    .addToUi();
}

/** Builds (or repairs) the Setup and RSVPs tabs. Safe to run again: it keeps your values. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SETUP_SHEET) || ss.insertSheet(SETUP_SHEET, 0);
  var raw = readRawSettings_(sh, true), existing = {};
  SETTINGS.forEach(function (s) { // keep the user's values; times are kept as their displayed text
    if (s.key && raw.hasOwnProperty(s.key)) existing[s.key] = s.type === 'time' ? raw[s.key].d : raw[s.key].v;
  });

  sh.clear();
  sh.getRange(1, 1, sh.getMaxRows(), 4).clearDataValidations();
  sh.getRange(1, 1, 1, 4).setValues([['Setting', 'Your value', 'Help', 'key']])
    .setFontWeight('bold').setBackground('#4b3b4f').setFontColor('#ffffff');

  var rows = [], formats = [];
  SETTINGS.forEach(function (s) {
    if (s.section) { rows.push([s.section, '', '', '']); return; }
    var v = existing.hasOwnProperty(s.key) ? existing[s.key] : defaultValue_(s);
    rows.push([s.label, v, s.help || '', s.key]);
  });
  sh.getRange(2, 1, rows.length, 4).setValues(rows);

  // formatting + dropdowns
  var yesNo = SpreadsheetApp.newDataValidation().requireValueInList(['Yes', 'No'], true).build();
  var themeRule = SpreadsheetApp.newDataValidation().requireValueInList(listThemeIds_(), true).build();
  var dateRule = SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build();
  SETTINGS.forEach(function (s, i) {
    var r = i + 2, cell = sh.getRange(r, 2);
    if (s.section) {
      sh.getRange(r, 1, 1, 3).setFontWeight('bold').setBackground('#f3e8ef').setFontColor('#4b3b4f');
      return;
    }
    if (s.type === 'yesno') cell.setDataValidation(yesNo);
    if (s.type === 'theme') cell.setDataValidation(themeRule);
    if (s.type === 'choice') cell.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(s.options, true).build());
    if (s.type === 'date') { cell.setDataValidation(dateRule); cell.setNumberFormat('ddd, mmm d, yyyy'); }
    if (s.type === 'time') cell.setNumberFormat('h:mm am/pm');
    if (s.type === 'long') cell.setWrap(true);
    if (s.key === 'passcode') cell.setBackground('#fff3d6');
  });
  sh.setColumnWidth(1, 230); sh.setColumnWidth(2, 340); sh.setColumnWidth(3, 420);
  sh.getRange(2, 3, rows.length, 1).setFontColor('#8d7d88').setWrap(true);
  sh.getRange(2, 1, rows.length, 1).setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.hideColumns(4);

  ensureRsvpSheet_();
  SpreadsheetApp.getActive().setActiveSheet(sh);
  try { SpreadsheetApp.getUi().alert('✅ Setup tab is ready.\n\nFill in column B ("Your value"), then follow the deploy steps in the README.'); } catch (e) {}
}

function defaultValue_(s) {
  if (s.def === '' || s.def == null) return '';
  if (s.type === 'date') { var p = String(s.def).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  if (s.type === 'time') { var t = parseTime_(s.def); return t ? fmtTime_(t) : ''; } // typed as text; Sheets turns it into a time
  return s.def;
}

function readRawSettings_(sh, withDisplay) {
  var out = {};
  if (!sh || sh.getLastRow() < 2) return out;
  var rng = sh.getRange(2, 1, sh.getLastRow() - 1, 4);
  var vals = rng.getValues(), disp = withDisplay ? rng.getDisplayValues() : null;
  vals.forEach(function (r, i) {
    if (!r[3]) return;
    out[String(r[3])] = withDisplay ? { v: r[1], d: disp[i][1] } : r[1];
  });
  return out;
}

/** {h, m} → "3:00 PM" */
function fmtTime_(t) {
  if (!t) return '';
  var h = t.h % 12 || 12;
  return h + ':' + (t.m < 10 ? '0' : '') + t.m + ' ' + (t.h < 12 ? 'AM' : 'PM');
}

/** "3:00 PM", "15:00", "3pm" → {h, m}. Time cells are read as displayed text to avoid
 *  Google Sheets' 1899 time-zone quirk. */
function parseTime_(s) {
  var m = String(s || '').trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(am|pm|a\.m\.|p\.m\.)?$/);
  if (!m) return null;
  var h = +m[1], min = +(m[2] || 0), ap = m[3] ? m[3].charAt(0) : '';
  if (ap === 'p' && h < 12) h += 12;
  if (ap === 'a' && h === 12) h = 0;
  if (h > 23 || min > 59) return null;
  return { h: h, m: min };
}

// ---------------------------------------------------------------------------
// Reading the settings into a clean config object
// ---------------------------------------------------------------------------
var CONFIG_CACHE_ = null;

function getConfig_() {
  if (CONFIG_CACHE_) return CONFIG_CACHE_;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var raw = readRawSettings_(ss.getSheetByName(SETUP_SHEET), true);
  var c = {};
  SETTINGS.forEach(function (s) {
    if (s.section) return;
    var cell = raw.hasOwnProperty(s.key) ? raw[s.key] : null;
    var v = cell ? cell.v : defaultValue_(s);
    if (s.type === 'yesno') v = String(v).trim().toLowerCase() === 'yes';
    else if (s.type === 'number') v = (v === '' || v == null) ? null : Math.max(0, Math.round(Number(v)) || 0);
    else if (s.type === 'date') v = (v instanceof Date) ? v : (v ? new Date(v) : null);
    else if (s.type === 'time') v = cell ? parseTime_(cell.d) : (s.def ? parseTime_(s.def) : null);
    else v = (v == null) ? '' : String(v).trim();
    c[s.key] = v;
  });
  c.tz = c.timezone || ss.getSpreadsheetTimeZone() || Session.getScriptTimeZone();
  if (!getThemeById_(c.theme)) c.theme = 'butterfly';
  if (!c.max_party) c.max_party = 10;
  c.kidsMode = c.count_mode !== 'Total guests only';
  CONFIG_CACHE_ = c;
  return c;
}

/** Menu: quick sanity check of the most common mistakes. */
function checkSettings() {
  var c = getConfig_(), problems = [];
  if (!c.title) problems.push('• Event title is empty.');
  if (!c.date) problems.push('• Date is empty.');
  if (!c.start) problems.push('• Start time is empty.');
  if (!c.passcode || c.passcode === 'change-me' || c.passcode.length < 8) problems.push('• Choose a passcode with 8+ characters (not "change-me").');
  if (c.link_url && !/^https?:\/\//i.test(c.link_url)) problems.push('• Action link must start with https://');
  if (c.link_url === 'https://example.com/waiver') problems.push('• Action link is still the example — replace it or clear it.');
  if (c.color_main && !/^#[0-9a-f]{6}$/i.test(c.color_main)) problems.push('• Main colour must look like #E0789A.');
  if (c.color_bg && !/^#[0-9a-f]{6}$/i.test(c.color_bg)) problems.push('• Background colour must look like #FBF6EF.');
  var msg = problems.length ? 'Please fix:\n\n' + problems.join('\n') : '✅ Looks good! Next: Deploy → New deployment (see README).';
  SpreadsheetApp.getUi().alert(msg);
}

/** Menu: shows the guest link and dashboard link once deployed. */
function showLinks() {
  var url = ScriptApp.getService().getUrl();
  var ui = SpreadsheetApp.getUi();
  if (!url) { ui.alert('Not deployed yet.\n\nOpen Extensions → Apps Script → Deploy → New deployment → Web app.'); return; }
  var html = HtmlService.createHtmlOutput(
    '<div style="font-family:Arial;font-size:14px;line-height:1.5">' +
    '<b>Guest RSVP link</b> (send this to guests):<br><input style="width:100%" value="' + url + '" onclick="this.select()"><br><br>' +
    '<b>Your dashboard</b> (keep private):<br><input style="width:100%" value="' + url + '?page=admin" onclick="this.select()">' +
    '<p style="color:#888">If you changed anything, publish a new version: Deploy → Manage deployments → ✏️ → New version.</p></div>'
  ).setWidth(520).setHeight(240);
  ui.showModalDialog(html, 'Your RSVP links');
}
