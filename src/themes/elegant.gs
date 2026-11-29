/** Theme: Elegant minimal — ivory, ink and gold. Dinners, anniversaries, graduations, milestone birthdays. */
var THEMES = THEMES || {};
THEMES.elegant = (function () {
  var gold = '#b8945a';
  var header = '<svg viewBox="0 0 400 70" preserveAspectRatio="xMidYMid meet">' +
    '<line x1="40" y1="40" x2="176" y2="40" stroke="' + gold + '" stroke-width="1"/><line x1="224" y1="40" x2="360" y2="40" stroke="' + gold + '" stroke-width="1"/>' +
    '<line x1="80" y1="45" x2="176" y2="45" stroke="' + gold + '" stroke-width=".5"/><line x1="224" y1="45" x2="320" y2="45" stroke="' + gold + '" stroke-width=".5"/>' +
    '<rect x="193" y="35" width="14" height="14" transform="rotate(45 200 42)" fill="none" stroke="' + gold + '" stroke-width="1.2"/>' +
    '<rect x="197" y="39" width="6" height="6" transform="rotate(45 200 42)" fill="' + gold + '"/>' +
    '<circle cx="184" cy="42" r="1.6" fill="' + gold + '"/><circle cx="216" cy="42" r="1.6" fill="' + gold + '"/>' +
    '</svg>';
  return {
    name: 'Elegant minimal',
    description: 'Ivory, ink and gold with clean lines. Dinners, anniversaries, graduations, milestone birthdays.',
    fonts: {
      url: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
      head: "'Cormorant Garamond', Georgia, serif", body: "'Inter', system-ui, sans-serif", headWeight: 600,
      headSpacing: '.01em'
    },
    colors: {
      bg: '#f8f5ef', card: '#ffffff', ink: '#1f1d1a', muted: '#7a746a', line: '#e7e0d3',
      main: '#1f1d1a', mainDeep: '#000000', mainSoft: '#f1ece3',
      accent: '#9a7a45', accentSoft: '#f5eedf', note: '#f7f1e6', noteLine: '#e3d3b3',
      ok: '#3f6b4f', okSoft: '#e8f0ea', badge: gold
    },
    stripe: [gold, '#d9c08f', gold],
    header: header, headerHeight: 70,
    floaters: [],
    emoji: { submit: '', yes: '', no: '', done: '✦' },
    radius: 6, buttonRadius: 4
  };
})();
