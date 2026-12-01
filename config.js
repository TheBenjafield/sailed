// Sailed: shared settings for both pages. Swap a service here without touching the pages
// (the OSM tile and Nominatim policies both ask that the service can be switched without a code change).
window.SAILED = {
  // Message relay: ntfy.sh, no account. Each phone POSTs one plain-text message (our JSON) to the
  // session topic; the presenter reads the topic as an SSE stream with since=all.
  // ntfy.sh limits (docs/publish.md "Limitations", read 01/12/2026): 4,096 bytes a message,
  // 60 requests per visitor (IP) at once then one per 5 s, 250 messages a visitor a day,
  // cache 12 h by default. A room on one wifi is one visitor: one POST per phone is well inside it.
  relay: 'https://ntfy.sh',
  topicPrefix: 'sailed-v1-',

  // Map tiles: OSM standard tiles. Policy (operations.osmfoundation.org/policies/tiles, read
  // 01/12/2026): HTTPS URL exactly this, visible attribution, browser UA and a Referer (so never
  // a restrictive Referrer-Policy), no prefetching.
  tiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  tileAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',

  // Satellite: EOxCloudless Sentinel-2 cloud-free mosaic from EOX's free public WMTS endpoint.
  // LICENCE, per EOX's FAQ and licence summary (cloudless.eox.at/documentation/faq and /license,
  // read 01/12/2026):
  //   2025 layer (s2cloudless-2025_3857): CC BY-NC-SA 4.0. Free for NON-COMMERCIAL use, education
  //     included. EOX bans commercial apps from pulling 2018+ layers off the public endpoint.
  //   2016 layer (s2cloudless_3857): CC BY 4.0, public endpoint allowed for any app, commercial
  //     included, at reasonable traffic.
  // Default is 2025 because it looks far better (compared side by side 01/12/2026: the 2016 mosaic
  // shows circular scene patches over open water off Scilly and the Caribbean; 2025 blends them).
  // BEFORE ANY PAID OR COMMERCIAL USE (e.g. a paid SeaBot course) set satYear to 2016, or buy a
  // licence from EOX. The credit must stay visible in the map (Leaflet's attribution control).
  // 10 m pixels, so native to about zoom 14; above that tiles are upscaled.
  satYear: 2025,
  satMaxNativeZoom: 14,

  // Place search: Nominatim. Policy (operations.osmfoundation.org/policies/nominatim, read
  // 01/12/2026): user-triggered searches only, no autocomplete, at most 1 request a second across
  // the whole app, attribution shown. The phone page searches only on Find/Enter, throttles to one
  // search per 1.5 s per phone and caches repeats. No reverse geocoding on tap.
  search: 'https://nominatim.openstreetmap.org/search',

  maxPlace: 40,
  maxStory: 160,
};

// Satellite tile URL and credit, built from satYear.
(function (C) {
  var layer = C.satYear === 2016 ? 's2cloudless_3857' : 's2cloudless-' + C.satYear + '_3857';
  var lic = C.satYear === 2016
    ? '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>'
    : '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>';
  C.satTiles = 'https://tiles.maps.eox.at/wmts/1.0.0/' + layer + '/default/g/{z}/{y}/{x}.jpg';
  C.satAttribution = '<a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless</a> by EOX IT Services GmbH' +
    ' (Contains modified Copernicus Sentinel data ' + C.satYear + '), ' + lic;
})(window.SAILED);

window.SAILED.topic = function (s) { return window.SAILED.topicPrefix + s; };

// Session code from ?s=, lower-case letters and digits only, 4 to 16 long. '' if missing or bad.
window.SAILED.session = function () {
  var s = (new URLSearchParams(location.search).get('s') || '').toLowerCase();
  return /^[a-z0-9]{4,16}$/.test(s) ? s : '';
};
