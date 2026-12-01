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

  // Place search: Nominatim. Policy (operations.osmfoundation.org/policies/nominatim, read
  // 01/12/2026): user-triggered searches only, no autocomplete, at most 1 request a second across
  // the whole app, attribution shown. The phone page searches only on Find/Enter, throttles to one
  // search per 1.5 s per phone and caches repeats. No reverse geocoding on tap.
  search: 'https://nominatim.openstreetmap.org/search',

  maxPlace: 40,
  maxStory: 160,
};

window.SAILED.topic = function (s) { return window.SAILED.topicPrefix + s; };

// Session code from ?s=, lower-case letters and digits only, 4 to 16 long. '' if missing or bad.
window.SAILED.session = function () {
  var s = (new URLSearchParams(location.search).get('s') || '').toLowerCase();
  return /^[a-z0-9]{4,16}$/.test(s) ? s : '';
};
