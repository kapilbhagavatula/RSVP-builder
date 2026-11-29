/** Theme: Dinosaurs & adventure — jungle greens, sunny orange, a friendly long-neck. */
var THEMES = THEMES || {};
THEMES.dinosaur = (function () {
  var header = '<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice">' +
    '<circle cx="330" cy="34" r="16" fill="#f4b942" opacity=".9"/>' +
    '<polygon points="268,112 300,48 316,48 350,112" fill="#c9a27a"/><path d="M300 48 q8 -10 16 0 z" fill="#e8772e"/>' +
    '<path d="M302 44 q-4 -12 4 -18 M310 42 q2 -14 10 -16" stroke="#b7b1a3" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' +
    '<path d="M0 104 Q70 72 150 98 T300 96 T400 90 V130 H0Z" fill="#b9d99a"/>' +
    '<path d="M0 116 Q90 96 190 114 T400 108 V130 H0Z" fill="#8cc163"/>' +
    '<path d="M44 112 Q40 70 52 40" stroke="#8a6a44" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<g fill="#5c9a4a"><ellipse cx="34" cy="40" rx="22" ry="7" transform="rotate(-25 34 40)"/><ellipse cx="70" cy="40" rx="22" ry="7" transform="rotate(25 70 40)"/><ellipse cx="44" cy="30" rx="18" ry="6" transform="rotate(-70 44 30)"/><ellipse cx="62" cy="30" rx="18" ry="6" transform="rotate(70 62 30)"/></g>' +
    '<g fill="#4f8a3e">' +
      '<path d="M150 100 Q132 104 112 116 Q136 110 158 108Z"/>' +
      '<ellipse cx="190" cy="100" rx="40" ry="18"/>' +
      '<path d="M212 92 Q224 62 232 38 L246 40 Q236 66 226 98Z"/>' +
      '<ellipse cx="244" cy="36" rx="13" ry="8"/>' +
      '<rect x="166" y="108" width="10" height="16" rx="4"/><rect x="200" y="108" width="10" height="16" rx="4"/>' +
    '</g>' +
    '<g fill="#86bd6e"><circle cx="180" cy="94" r="4"/><circle cx="196" cy="90" r="3"/><circle cx="206" cy="100" r="3.5"/></g>' +
    '<circle cx="249" cy="34" r="2" fill="#1e2a1a"/><path d="M252 40 q3 1 5 -1" stroke="#1e2a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<g fill="#e8772e" opacity=".55"><ellipse cx="96" cy="124" rx="4" ry="3"/><ellipse cx="110" cy="120" rx="4" ry="3"/><ellipse cx="124" cy="124" rx="4" ry="3"/></g>' +
    '</svg>';
  return {
    name: 'Dinosaurs & adventure',
    description: 'Bold jungle greens and sunny orange with a friendly dinosaur. Kids’ parties, adventure themes.',
    fonts: {
      url: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap',
      head: "'Fredoka', 'Trebuchet MS', sans-serif", body: "'Nunito', system-ui, sans-serif", headWeight: 700
    },
    colors: {
      bg: '#f4f1e4', card: '#fffdf6', ink: '#2f3a2a', muted: '#6f7a66', line: '#e5e0cc',
      main: '#e8772e', mainDeep: '#c45f1c', mainSoft: '#fdeedf',
      accent: '#4f8a3e', accentSoft: '#e6f2df', note: '#fff4d1', noteLine: '#f1dc95',
      ok: '#4f8a3e', okSoft: '#e6f2df', badge: '#4f8a3e'
    },
    stripe: ['#e8772e', '#f4b942', '#8cc63f', '#4aa3a2', '#4f8a3e'],
    header: header, headerHeight: 130,
    floaters: [],
    emoji: { submit: '🦖', yes: '🦕', no: '😢', done: '🦖' },
    radius: 20, buttonRadius: 16
  };
})();
