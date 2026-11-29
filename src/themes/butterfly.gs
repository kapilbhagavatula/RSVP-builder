/** Theme: Butterfly & rainbow — soft pastels, balloon garland, fluttering butterflies. */
var THEMES = THEMES || {};
THEMES.butterfly = (function () {
  function bfly(w1, w2) {
    return '<svg viewBox="0 0 64 64"><g class="wing">' +
      '<path d="M32 30C20 6 2 10 6 26c3 10 16 10 26 6Z" fill="' + w1 + '"/><path d="M32 34c-10 2-22 10-16 20 6 6 14-6 16-18Z" fill="' + w2 + '"/>' +
      '<path d="M32 30C44 6 62 10 58 26c-3 10-16 10-26 6Z" fill="' + w1 + '"/><path d="M32 34c10 2 22 10 16 20-6 6-14-6-16-18Z" fill="' + w2 + '"/>' +
      '</g><rect x="30.5" y="22" width="3" height="26" rx="1.5" fill="#8a6d7a"/></svg>';
  }
  var balloons = [[10,14,30,'#f6b8c9'],[62,10,24,'#c8b4ea'],[40,44,18,'#f8e19a'],[104,22,20,'#bcd9b3'],[140,6,18,'#f6b8c9'],[84,48,11,'#fbd6e0'],
    [176,4,14,'#f8e19a'],[200,12,12,'#c8b4ea'],[224,4,14,'#bcd9b3'],[260,6,18,'#f6b8c9'],[296,22,20,'#c8b4ea'],[316,48,11,'#f8e19a'],
    [338,10,24,'#bcd9b3'],[390,14,30,'#f6b8c9'],[360,44,18,'#c8b4ea']];
  var header = '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMin slice">' +
    '<g stroke="#9cbf92" stroke-width="2" fill="none" opacity=".8"><path d="M40 40 q-6 40 -18 70"/><path d="M360 40 q6 40 18 70"/><path d="M92 46 q2 26 -6 48"/><path d="M308 46 q-2 26 6 48"/></g>' +
    '<g fill="#bcd9b3"><ellipse cx="24" cy="92" rx="6" ry="3" transform="rotate(-40 24 92)"/><ellipse cx="34" cy="74" rx="6" ry="3" transform="rotate(30 34 74)"/><ellipse cx="376" cy="92" rx="6" ry="3" transform="rotate(40 376 92)"/><ellipse cx="366" cy="74" rx="6" ry="3" transform="rotate(-30 366 74)"/></g>' +
    balloons.map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="' + b[3] + '"/><circle cx="' + (b[0] - b[2] * .3) + '" cy="' + (b[1] - b[2] * .3) + '" r="' + (b[2] * .35) + '" fill="#fff" opacity=".35"/>'; }).join('') +
    '<g fill="#e0789a"><circle cx="120" cy="34" r="4"/><circle cx="280" cy="34" r="4"/><circle cx="24" cy="54" r="3"/><circle cx="376" cy="54" r="3"/></g></svg>';
  return {
    name: 'Butterfly & rainbow',
    description: 'Soft pastels with a balloon garland and floating butterflies. Great for little ones.',
    fonts: {
      url: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;600;700;800&display=swap',
      head: "'Fraunces', Georgia, serif", body: "'Nunito', system-ui, sans-serif", headWeight: 700
    },
    colors: {
      bg: '#fbf6ef', card: '#fffdf9', ink: '#4b3b4f', muted: '#8d7d88', line: '#f0e4e4',
      main: '#e0789a', mainDeep: '#c95f84', mainSoft: '#fdeef2',
      accent: '#8e72c4', accentSoft: '#f3edfb', note: '#fdf6dc', noteLine: '#f3e3ad',
      ok: '#5f9161', okSoft: '#eef6ea', badge: '#f6b8c9'
    },
    stripe: ['#f6b8c9', '#ffcfae', '#f8e19a', '#bcd9b3', '#a9dfe0', '#c8b4ea'],
    header: header, headerHeight: 120,
    floaters: [bfly('#f6b8c9', '#fbd6e0'), bfly('#c8b4ea', '#e3d7f6'), bfly('#f8d987', '#fbeab8')],
    emoji: { submit: '🦋', yes: '🎉', no: '😢', done: '🦋' },
    radius: 22, buttonRadius: 999
  };
})();
