/**
 * RSVP Kit — Code.gs
 * Web app entry point, guest RSVP handling, host dashboard API and email alerts.
 *
 *   Guest page:      <web app URL>
 *   Host dashboard:  <web app URL>?page=admin
 *
 * You should not need to edit this file. Everything about your event is in the "Setup" tab.
 */

var HEADERS = ['ID', 'Submitted', 'Updated', 'Name', 'Phone', 'Email', 'Attending', 'Adults', 'Kids', 'Total',
               'Kids names', 'Dietary', 'Message', 'Answer 1', 'Answer 2', 'Answer 3', 'Link done', 'Last reminded'];
var COL = {}; HEADERS.forEach(function (h, i) { COL[h] = i; });

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------
function doGet(e) {
  var admin = e && e.parameter && e.parameter.page === 'admin';
  var cfg = getConfig_();
  var theme = getThemeById_(cfg.theme);
  var t = HtmlService.createTemplateFromFile(admin ? 'Admin' : 'Rsvp');
  t.css = themeCss_(theme, cfg);
  t.fontsUrl = theme.fonts.url;
  t.boot = safeJson_(admin ? { title: cfg.title, theme: { name: theme.name } } : publicBoot_(cfg, theme));
  return t.evaluate()
    .setTitle(admin ? cfg.title + ' · Host' : cfg.title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** JSON that is safe to drop inside a <script> tag. */
function safeJson_(o) {
  return JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/** Everything the guest page needs — and nothing private. */
function publicBoot_(cfg, theme) {
  var when = eventWhen_(cfg);
  var closed = isClosed_(cfg);
  return {
    occasion: cfg.occasion, eyebrow: cfg.eyebrow, title: cfg.title, subtitle: cfg.subtitle, badge: cfg.badge,
    host: cfg.host, intro: cfg.intro,
    dateLabel: when.dateLabel, timeLabel: when.timeLabel, calUrl: when.calUrl,
    venue: cfg.venue, address: cfg.address,
    mapUrl: (cfg.venue || cfg.address) ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([cfg.venue, cfg.address].filter(String).join(' ')) : '',
    noteTitle: cfg.note_title, noteText: cfg.note_text,
    goodToKnow: String(cfg.good_to_know || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(String),
    form: {
      kidsMode: cfg.kidsMode, maxParty: cfg.max_party,
      askEmail: cfg.ask_email, askKidsNames: cfg.kidsMode && cfg.ask_kids_names, askDietary: cfg.ask_dietary,
      askMessage: cfg.ask_message, messageLabel: cfg.message_label || 'A note for the host',
      questions: questions_(cfg)
    },
    link: cfg.link_url ? { url: cfg.link_url, label: cfg.link_label || 'Open link', note: cfg.link_note } : null,
    deadlineLabel: cfg.deadline ? Utilities.formatDate(cfg.deadline, cfg.tz, 'EEEE, MMMM d') : '',
    closed: closed,
    theme: { id: cfg.theme, name: theme.name, header: theme.header, headerHeight: theme.headerHeight || 110,
             floaters: theme.floaters || [], emoji: theme.emoji || {} }
  };
}

function questions_(cfg) {
  return ['q1', 'q2', 'q3'].map(function (k, i) { return { id: k, n: i + 1, label: cfg[k] }; }).filter(function (q) { return q.label; });
}

/** Human labels + Google Calendar link for the event. */
function eventWhen_(cfg) {
  var out = { dateLabel: '', timeLabel: '', calUrl: '' };
  if (cfg.date) out.dateLabel = Utilities.formatDate(cfg.date, cfg.tz, 'EEEE, MMMM d, yyyy');
  if (cfg.start) out.timeLabel = fmtTime_(cfg.start) + (cfg.end ? ' – ' + fmtTime_(cfg.end) : '');
  if (cfg.date && cfg.start) {
    var day = Utilities.formatDate(cfg.date, cfg.tz, 'yyyyMMdd');
    var hhmm = function (t) { return (t.h < 10 ? '0' : '') + t.h + (t.m < 10 ? '0' : '') + t.m + '00'; };
    var end = cfg.end || { h: Math.min(23, cfg.start.h + 2), m: cfg.start.m };
    var details = [cfg.note_text, cfg.link_url ? (cfg.link_label + ': ' + cfg.link_url) : ''].filter(String).join('\n\n');
    out.calUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(cfg.title) +
      '&dates=' + day + 'T' + hhmm(cfg.start) + '/' + day + 'T' + hhmm(end) +
      '&ctz=' + encodeURIComponent(cfg.tz) +
      '&location=' + encodeURIComponent([cfg.venue, cfg.address].filter(String).join(', ')) +
      '&details=' + encodeURIComponent(details);
  }
  return out;
}

function isClosed_(cfg) {
  if (!cfg.deadline) return false;
  var today = Utilities.formatDate(new Date(), cfg.tz, 'yyyyMMdd');
  return today > Utilities.formatDate(cfg.deadline, cfg.tz, 'yyyyMMdd');
}

// ---------------------------------------------------------------------------
// RSVPs sheet
// ---------------------------------------------------------------------------
function ensureRsvpSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(RSVP_SHEET);
  if (!sh) sh = ss.insertSheet(RSVP_SHEET);
  var cfg = getConfig_();
  var head = HEADERS.slice();
  questions_(cfg).forEach(function (q) { head[COL['Answer ' + q.n]] = 'Answer ' + q.n + ': ' + q.label; });
  if (cfg.link_url) head[COL['Link done']] = (cfg.link_done_label || 'Link') + ' done';
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#f3e8ef');
  sh.setFrozenRows(1);
  return sh;
}

function readAll_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET) || ensureRsvpSheet_();
  var last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, HEADERS.length).getValues().map(function (r, i) {
    var iso = function (v) { return v instanceof Date ? v.toISOString() : (v ? String(v) : ''); };
    return {
      row: i + 2, id: String(r[COL.ID]), submitted: iso(r[COL.Submitted]), updated: iso(r[COL.Updated]),
      name: String(r[COL.Name] || ''), phone: String(r[COL.Phone] || ''), email: String(r[COL.Email] || ''),
      attending: String(r[COL.Attending] || ''), adults: Number(r[COL.Adults]) || 0, kids: Number(r[COL.Kids]) || 0,
      kidsNames: String(r[COL['Kids names']] || ''), dietary: String(r[COL.Dietary] || ''), message: String(r[COL.Message] || ''),
      a1: String(r[COL['Answer 1']] || ''), a2: String(r[COL['Answer 2']] || ''), a3: String(r[COL['Answer 3']] || ''),
      linkDone: /^(yes|true)$/i.test(String(r[COL['Link done']])), lastReminded: iso(r[COL['Last reminded']])
    };
  }).filter(function (g) { return g.id; });
}

function writeRow_(rowNum, g) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET) || ensureRsvpSheet_();
  var row = [];
  row[COL.ID] = g.id;
  row[COL.Submitted] = g.submitted ? new Date(g.submitted) : new Date();
  row[COL.Updated] = new Date();
  row[COL.Name] = g.name; row[COL.Phone] = "'" + (g.phone || ''); row[COL.Email] = g.email || '';
  row[COL.Attending] = g.attending; row[COL.Adults] = g.adults; row[COL.Kids] = g.kids; row[COL.Total] = g.adults + g.kids;
  row[COL['Kids names']] = g.kidsNames || ''; row[COL.Dietary] = g.dietary || ''; row[COL.Message] = g.message || '';
  row[COL['Answer 1']] = g.a1 || ''; row[COL['Answer 2']] = g.a2 || ''; row[COL['Answer 3']] = g.a3 || '';
  row[COL['Link done']] = g.linkDone ? 'Yes' : 'No';
  row[COL['Last reminded']] = g.lastReminded ? new Date(g.lastReminded) : '';
  sh.getRange(rowNum, 1, 1, HEADERS.length).setValues([row]);
}

function nextRow_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET) || ensureRsvpSheet_();
  return Math.max(2, sh.getLastRow() + 1);
}

var digits_ = function (s) { return String(s || '').replace(/\D/g, '').slice(-10); };
var clean_ = function (s, n) { return String(s == null ? '' : s).replace(/[<>]/g, '').trim().slice(0, n || 200); };
function count_(v, max) { return Math.max(0, Math.min(max || 20, parseInt(v, 10) || 0)); }
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

// ---------------------------------------------------------------------------
// Guest side
// ---------------------------------------------------------------------------
function submitRsvp(form) {
  var cfg = getConfig_();
  if (isClosed_(cfg)) throw new Error('RSVPs for this event are now closed. Please contact the host.');
  form = form || {};

  var name = clean_(form.name, 80), phone = clean_(form.phone, 25), email = clean_(form.email, 120);
  var attending = form.attending === 'No' ? 'No' : 'Yes';
  if (!name) throw new Error('Please enter your name.');
  if (digits_(phone).length < 7) throw new Error('Please enter your mobile number.');
  if (cfg.ask_email && email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please check your email address.');

  var max = cfg.max_party || 10, adults = 0, kids = 0;
  if (attending === 'Yes') {
    if (cfg.kidsMode) { adults = count_(form.adults, 99); kids = count_(form.kids, 99); }
    else adults = count_(form.guests, 99);
    if (adults + kids === 0) throw new Error('Please tell us how many people are coming.');
    if (adults + kids > max) throw new Error('Please keep your party to ' + max + ' or fewer.');
  }

  return withLock_(function () {
    var all = readAll_();
    var existing = all.filter(function (g) { return digits_(g.phone) === digits_(phone); })[0];

    if (attending === 'Yes' && cfg.capacity) {
      var others = all.filter(function (g) { return g !== existing && g.attending === 'Yes'; })
                      .reduce(function (s, g) { return s + g.adults + g.kids; }, 0);
      if (others + adults + kids > cfg.capacity) {
        var left = Math.max(0, cfg.capacity - others);
        throw new Error(left ? 'Sorry, only ' + left + ' spot' + (left === 1 ? '' : 's') + ' left. Please adjust your numbers or contact the host.'
                             : 'Sorry, this event is full. Please contact the host.');
      }
    }

    var g = Object.assign({ id: Utilities.getUuid().slice(0, 8), linkDone: false, lastReminded: '' }, existing || {}, {
      name: name, phone: phone, email: cfg.ask_email ? email : (existing ? existing.email : ''),
      attending: attending, adults: adults, kids: kids,
      kidsNames: (cfg.kidsMode && cfg.ask_kids_names && attending === 'Yes') ? clean_(form.kidsNames, 150) : '',
      dietary: cfg.ask_dietary && attending === 'Yes' ? clean_(form.dietary, 200) : '',
      message: cfg.ask_message ? clean_(form.message, 400) : '',
      a1: cfg.q1 ? clean_(form.a1, 300) : '', a2: cfg.q2 ? clean_(form.a2, 300) : '', a3: cfg.q3 ? clean_(form.a3, 300) : ''
    });
    writeRow_(existing ? existing.row : nextRow_(), g);
    notifyHost_(cfg, g, existing);
    return { updated: !!existing, attending: attending, adults: adults, kids: kids, name: name };
  });
}

// ---------------------------------------------------------------------------
// Host side — every call checks the passcode on the server
// ---------------------------------------------------------------------------
function check_(key) {
  var cfg = getConfig_();
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get('pw_fails') || 0);
  if (fails >= 20) throw new Error('Too many wrong attempts. Try again in 10 minutes.');
  if (!cfg.passcode || cfg.passcode === 'change-me') throw new Error('Set your own passcode in the Setup tab first, then publish a new version.');
  if (String(key) !== cfg.passcode) {
    cache.put('pw_fails', String(fails + 1), 600);
    throw new Error('Wrong passcode.');
  }
  return cfg;
}

function adminLoad(key) {
  var cfg = check_(key);
  var when = eventWhen_(cfg);
  var url = ScriptApp.getService().getUrl();
  return {
    guests: readAll_(),
    rsvpUrl: url,
    sheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    event: {
      title: cfg.title, occasion: cfg.occasion, host: cfg.host, dateLabel: when.dateLabel, timeLabel: when.timeLabel,
      venue: cfg.venue, address: cfg.address, noteText: cfg.note_text,
      kidsMode: cfg.kidsMode, capacity: cfg.capacity, closed: isClosed_(cfg),
      deadlineLabel: cfg.deadline ? Utilities.formatDate(cfg.deadline, cfg.tz, 'EEE, MMM d') : '',
      askEmail: cfg.ask_email, askKidsNames: cfg.kidsMode && cfg.ask_kids_names, askDietary: cfg.ask_dietary, askMessage: cfg.ask_message,
      questions: questions_(cfg),
      link: cfg.link_url ? { url: cfg.link_url, label: cfg.link_label, note: cfg.link_note, track: cfg.link_track, doneLabel: cfg.link_done_label || 'Link' } : null
    }
  };
}

function adminSave(key, g) {
  var cfg = check_(key);
  g = g || {};
  return withLock_(function () {
    var all = readAll_();
    var existing = g.id ? all.filter(function (x) { return x.id === g.id; })[0] : null;
    var att = g.attending === 'No' ? 'No' : 'Yes';
    var rec = Object.assign({ id: Utilities.getUuid().slice(0, 8), lastReminded: '' }, existing || {}, {
      name: clean_(g.name, 80), phone: clean_(g.phone, 25), email: clean_(g.email, 120), attending: att,
      adults: att === 'No' ? 0 : count_(g.adults, 50), kids: att === 'No' || !cfg.kidsMode ? 0 : count_(g.kids, 50),
      kidsNames: clean_(g.kidsNames, 150), dietary: clean_(g.dietary, 200), message: clean_(g.message, 400),
      a1: clean_(g.a1, 300), a2: clean_(g.a2, 300), a3: clean_(g.a3, 300), linkDone: !!g.linkDone
    });
    if (!rec.name) throw new Error('Name is required.');
    writeRow_(existing ? existing.row : nextRow_(), rec);
    return adminLoad(key);
  });
}

function adminSetField(key, id, field, value) {
  check_(key);
  return withLock_(function () {
    var g = readAll_().filter(function (x) { return x.id === id; })[0];
    if (!g) throw new Error('Guest not found — try Refresh.');
    if (field === 'linkDone') g.linkDone = !!value;
    else if (field === 'reminded') g.lastReminded = new Date().toISOString();
    else throw new Error('Unknown field.');
    writeRow_(g.row, g);
    return adminLoad(key);
  });
}

function adminDelete(key, id) {
  check_(key);
  return withLock_(function () {
    var g = readAll_().filter(function (x) { return x.id === id; })[0];
    if (g) SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET).deleteRow(g.row);
    return adminLoad(key);
  });
}

// ---------------------------------------------------------------------------
// Email alert to the host
// ---------------------------------------------------------------------------
function notifyHost_(cfg, g, before) {
  try {
    var to = String(cfg.alert_emails || '').trim();
    if (/^off$/i.test(to)) return;
    if (!to) to = Session.getEffectiveUser().getEmail();
    if (!to) return;
    var theme = getThemeById_(cfg.theme), col = resolveColors_(theme, cfg);
    var yes = g.attending === 'Yes';
    var count = cfg.kidsMode ? g.adults + ' adult' + (g.adults === 1 ? '' : 's') + ', ' + g.kids + ' kid' + (g.kids === 1 ? '' : 's')
                             : g.adults + ' guest' + (g.adults === 1 ? '' : 's');
    var headline = yes ? g.name + ' is coming (' + count + ')' : g.name + " can't make it";
    var going = readAll_().filter(function (x) { return x.attending === 'Yes'; });
    var A = going.reduce(function (s, x) { return s + x.adults; }, 0), K = going.reduce(function (s, x) { return s + x.kids; }, 0);
    var esc = function (s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var row = function (k, v) { return v ? '<tr><td style="padding:3px 14px 3px 0;color:#888;vertical-align:top">' + esc(k) + '</td><td>' + esc(v) + '</td></tr>' : ''; };
    var prev = before ? '<p style="color:#888;font-size:13px;margin:4px 0 0">Updated — previously: ' +
      (before.attending === 'Yes' ? 'Yes · ' + (before.adults + before.kids) + ' guests' : 'No') + '</p>' : '';
    var qs = questions_(cfg);
    var html =
      '<div style="font-family:Arial,sans-serif;color:' + col.ink + ';max-width:520px">' +
      '<div style="height:5px;background:' + col.main + ';border-radius:4px"></div>' +
      '<div style="color:#888;font-size:12px;margin-top:12px">' + esc(cfg.occasion) + ' · ' + esc(cfg.title) + '</div>' +
      '<h2 style="color:' + col.mainDeep + ';margin:4px 0 2px;font-size:20px">' + (yes ? '✅ ' : '❌ ') + esc(headline) + '</h2>' + prev +
      '<table style="font-size:14px;border-collapse:collapse;margin:12px 0">' +
      row('Phone', g.phone) + row('Email', g.email) + row("Kids' names", g.kidsNames) + row('Dietary', g.dietary) +
      row(cfg.message_label || 'Note', g.message) +
      (qs[0] ? row(qs[0].label, g['a' + qs[0].n]) : '') + (qs[1] ? row(qs[1].label, g['a' + qs[1].n]) : '') + (qs[2] ? row(qs[2].label, g['a' + qs[2].n]) : '') +
      '</table>' +
      '<div style="background:' + col.mainSoft + ';border-radius:10px;padding:10px 14px;font-size:14px"><b>Running total:</b> ' +
      (A + K) + ' coming' + (cfg.kidsMode ? ' — ' + A + ' adults, ' + K + ' kids' : '') + ' (' + going.length + ' replies)' +
      (cfg.capacity ? ' · capacity ' + cfg.capacity : '') + '</div>' +
      '<p style="font-size:14px"><a style="color:' + col.mainDeep + '" href="' + ScriptApp.getService().getUrl() + '?page=admin">Open your dashboard →</a></p></div>';
    MailApp.sendEmail({ to: to, subject: (before ? '[Updated] ' : '') + 'RSVP · ' + cfg.title + ': ' + headline, htmlBody: html, name: cfg.title + ' RSVPs' });
  } catch (err) {
    console.error('RSVP alert email failed: ' + err); // never block a guest's RSVP because of email
  }
}

/** Menu / editor: approve email permission and see a sample alert. Adds nothing to your RSVP list. */
function testEmail() {
  var cfg = getConfig_();
  notifyHost_(cfg, { name: 'Test Family', phone: '(555) 010-0000', email: 'test@example.com', attending: 'Yes',
                     adults: 2, kids: cfg.kidsMode ? 1 : 0, kidsNames: 'Test Kid', message: 'This is a test alert', a1: '', a2: '', a3: '' }, null);
  try { SpreadsheetApp.getUi().alert('Test email sent (unless alerts are "off"). Check your inbox.'); } catch (e) {}
}
