// Sailed: the two map markers. Best is a green rectangular flag, worst a red swallowtail, so the
// two read apart by shape as well as colour (red/green alone fails for colour-blind viewers).
window.SAILED_COLOURS = { b: '#0f9d67', w: '#d9363e', ink: '#14202b' };

window.flagIcon = function (kind, opts) {
  var o = opts || {};
  var h = o.size || 38;
  var w = Math.round(h * 0.7);
  var c = window.SAILED_COLOURS;
  var cloth = kind === 'b'
    ? 'M5 3 H26 V16 H5 Z'                    // rectangle
    : 'M5 3 H26 L19 9.5 L26 16 H5 Z';        // swallowtail
  var html =
    '<div class="flag flag-' + kind + ' ' + (o.cls || '') + '" style="width:' + w + 'px;height:' + h + 'px">' +
    '<svg viewBox="0 0 28 40" width="' + w + '" height="' + h + '" aria-hidden="true">' +
    '<ellipse cx="4.5" cy="37.6" rx="3.6" ry="1.5" fill="' + c.ink + '" opacity=".28"/>' +
    '<path d="' + cloth + '" fill="' + (kind === 'b' ? c.b : c.w) + '" stroke="' + c.ink + '" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<line x1="4" y1="2" x2="4" y2="37.4" stroke="' + c.ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '</svg></div>';
  return L.divIcon({
    html: html,
    className: 'flag-icon',
    iconSize: [w, h],
    iconAnchor: [Math.round(w * 4 / 28), Math.round(h * 37.4 / 40)],
  });
};
