/**
 * RSVP Kit — Themes.gs
 * Theme registry + turns a theme into CSS variables.
 * Each theme lives in its own file (themes/<id>.gs) and registers itself:
 *     var THEMES = THEMES || {};
 *     THEMES.myTheme = { ... };
 * See docs/THEMES.md for the full list of fields.
 */
var THEMES = THEMES || {};

function listThemeIds_() { return Object.keys(THEMES).sort(); }
function getThemeById_(id) { return THEMES[String(id || '').trim()] || null; }

// --- tiny colour helpers ----------------------------------------------------
function hexToRgb_(h) {
  h = String(h).replace('#', '');
  if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
  var n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex_(r) {
  return '#' + r.map(function (x) { x = Math.max(0, Math.min(255, Math.round(x))); return (x < 16 ? '0' : '') + x.toString(16); }).join('');
}
function mix_(a, b, t) { // t = share of b
  var A = hexToRgb_(a), B = hexToRgb_(b);
  return rgbToHex_([0, 1, 2].map(function (i) { return A[i] + (B[i] - A[i]) * t; }));
}
function isHex_(v) { return /^#[0-9a-f]{6}$/i.test(String(v || '')); }

/** Returns the final colour set after applying the Setup tab's optional overrides. */
function resolveColors_(theme, cfg) {
  var c = JSON.parse(JSON.stringify(theme.colors));
  if (cfg && isHex_(cfg.color_main)) {
    c.main = cfg.color_main;
    c.mainDeep = mix_(cfg.color_main, '#000000', 0.18);
    c.mainSoft = mix_(cfg.color_main, '#ffffff', 0.88);
  }
  if (cfg && isHex_(cfg.color_bg)) {
    c.bg = cfg.color_bg;
    c.card = mix_(cfg.color_bg, '#ffffff', 0.7);
  }
  return c;
}

/** CSS custom properties consumed by Rsvp.html and Admin.html. */
function themeCss_(theme, cfg) {
  var c = resolveColors_(theme, cfg), f = theme.fonts;
  var vars = {
    '--bg': c.bg, '--card': c.card, '--ink': c.ink, '--muted': c.muted, '--line': c.line,
    '--main': c.main, '--main-deep': c.mainDeep, '--main-soft': c.mainSoft,
    '--accent': c.accent, '--accent-soft': c.accentSoft,
    '--note': c.note, '--note-line': c.noteLine,
    '--ok': c.ok, '--ok-soft': c.okSoft,
    '--badge': c.badge || c.main, '--badge-ink': c.badgeInk || '#ffffff',
    '--on-main': c.onMain || '#ffffff',
    '--stripe': 'linear-gradient(90deg,' + theme.stripe.join(',') + ')',
    '--font-head': f.head, '--font-body': f.body,
    '--head-weight': String(f.headWeight || 700),
    '--head-transform': f.headUpper ? 'uppercase' : 'none',
    '--head-spacing': f.headSpacing || 'normal',
    '--radius': (theme.radius == null ? 22 : theme.radius) + 'px',
    '--btn-radius': (theme.buttonRadius == null ? 999 : theme.buttonRadius) + 'px'
  };
  return ':root{' + Object.keys(vars).map(function (k) { return k + ':' + vars[k]; }).join(';') + '}';
}
