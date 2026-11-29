/** Theme: Floral — blush, sage and cream with a soft floral swag. Weddings, showers, brunches. */
var THEMES = THEMES || {};
THEMES.floral = (function () {
  function flower(x, y, r, petal, centre) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = (i * 72 - 90) * Math.PI / 180;
      s += '<circle cx="' + (x + Math.cos(a) * r * .62).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * .62).toFixed(1) + '" r="' + (r * .5).toFixed(1) + '" fill="' + petal + '"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .28).toFixed(1) + '" fill="' + centre + '"/>';
  }
  function leaf(x, y, rot, col) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="4" transform="rotate(' + rot + ' ' + x + ' ' + y + ')" fill="' + col + '"/>'; }
  var g = '#a9bfa2', g2 = '#c7d6c0';
  var header = '<svg viewBox="0 0 400 110" preserveAspectRatio="xMidYMin slice">' +
    '<path d="M-10 18 Q60 70 140 40 Q200 18 260 40 Q340 70 410 18" stroke="' + g + '" stroke-width="1.6" fill="none"/>' +
    [leaf(30,36,30,g),leaf(52,50,-20,g2),leaf(92,56,10,g),leaf(118,46,-30,g2),leaf(170,28,20,g),leaf(230,28,-20,g),leaf(282,46,30,g2),leaf(308,56,-10,g),leaf(348,50,20,g2),leaf(370,36,-30,g)].join('') +
    flower(14, 14, 20, '#f2c6c2', '#e3a59f') + flower(64, 40, 13, '#f7dfc8', '#e9c3a0') + flower(140, 36, 10, '#e7dcef', '#c9b6d9') +
    flower(200, 22, 14, '#f2c6c2', '#e3a59f') + flower(260, 36, 10, '#f7dfc8', '#e9c3a0') + flower(336, 40, 13, '#e7dcef', '#c9b6d9') + flower(386, 14, 20, '#f2c6c2', '#e3a59f') +
    '<g fill="#f2c6c2"><circle cx="104" cy="66" r="3"/><circle cx="296" cy="66" r="3"/><circle cx="178" cy="46" r="2.5"/><circle cx="222" cy="46" r="2.5"/></g>' +
    '</svg>';
  var petal = function (c) { return '<svg viewBox="0 0 40 40"><g class="wing"><ellipse cx="20" cy="20" rx="8" ry="14" fill="' + c + '" transform="rotate(30 20 20)"/></g></svg>'; };
  return {
    name: 'Floral',
    description: 'Blush, sage and cream with a soft floral swag. Weddings, bridal & baby showers, brunches.',
    fonts: {
      url: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Lato:wght@400;700;900&display=swap',
      head: "'Playfair Display', Georgia, serif", body: "'Lato', system-ui, sans-serif", headWeight: 600
    },
    colors: {
      bg: '#fbf7f3', card: '#fffdfb', ink: '#4a3f3c', muted: '#8c7f7a', line: '#eee3dc',
      main: '#c07a7f', mainDeep: '#a0606a', mainSoft: '#f7e9e8',
      accent: '#7f9a7a', accentSoft: '#edf2ea', note: '#f8efe6', noteLine: '#ead7c4',
      ok: '#6f8f6a', okSoft: '#edf2ea', badge: '#c07a7f'
    },
    stripe: ['#f2c6c2', '#f7dfc8', '#e9e2c7', '#c9d8c0', '#d6cfe6'],
    header: header, headerHeight: 110,
    floaters: [petal('#f2c6c2'), petal('#f7dfc8')],
    emoji: { submit: '🌸', yes: '💐', no: '💌', done: '🌸' },
    radius: 18, buttonRadius: 999
  };
})();
