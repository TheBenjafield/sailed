# Sailed: best and worst place you've sailed

A classroom icebreaker. Everyone scans a QR code and plants two flags on a map: the best place they've
ever sailed and the worst, each with a line about what they were doing. No names. The screen plays them
back one mystery sailor at a time, and the room guesses who before the owner owns up and tells the story.

Live: <https://thebenjafield.github.io/sailed/>

| File | What |
|---|---|
| `index.html` | The phone page (what the QR code opens). Pick the Best or Worst flag, tap the map (or search) to plant it, type its words under the map; tap a planted flag to edit it; one Send. |
| `present.html` | The big screen: QR code, live count, flags dropping in, then the guessing game and the whole chart. |
| `config.js` | Every outside service in one place (relay, map tiles, place search) and the text limits. |
| `flags.js` | The two markers: green rectangle for best, red swallowtail for worst (shape as well as colour). |
| `tools/make_qr.py` | `python tools/make_qr.py <session>` writes `_qr/<session>.png` (gitignored) for a slide or print. |

Static files only, served by GitHub Pages from `main`. No build step.

## Running it on the day

1. Open `present.html?s=<session>` on the classroom PC and press **F** for full screen. Opening
   `present.html` with no `?s=` makes a fresh session and puts it in the address bar, so a reload keeps it.
2. Leave the QR code up while people scan and fill in (about three minutes). The count and the flags update live.
3. Press **Right arrow**, **Space** or a presentation clicker to start. Each sailor is three steps: their
   best, their worst, then "Who is it?" with both flags joined. The room guesses, the owner owns up and tells
   the story, next.
4. **C** shows the whole chart at any point; the last sailor leads into it too. **H** hides a sailor (skips
   it, remembered on that PC). **Q** brings the QR code back for late arrivals. **?** lists the keys.
5. `present.html?demo=1` plays four sample sailors on the screen only, nothing sent, for a dry run.

## Standing configuration, and why

- **Relay: [ntfy.sh](https://ntfy.sh), no account.** Each phone POSTs one message (our JSON as plain text) to
  topic `sailed-v1-<session>`; the screen reads it as an SSE stream with `since=all`, so a reload or a late
  start replays everything still cached. ntfy.sh keeps messages for 12 hours (checked: a publish returned
  `expires` = time + 43,200 s). Limits per visitor (IP): 60 requests at once then one per 5 s, 250 messages
  a day, 4,096 bytes a message. A room on one wifi counts as one visitor; one POST per phone is well inside.
  Topic names are the only protection: anyone with the session code can read or post. Fine for anonymous
  sailing stories, not for anything else.
- **Map: [OpenStreetMap](https://www.openstreetmap.org) standard tiles** under the
  [tile usage policy](https://operations.osmfoundation.org/policies/tiles/): the exact HTTPS URL, visible
  attribution, the browser's own User-Agent and Referer (the pages set a normal Referrer-Policy, never a
  restrictive one), no prefetching. Used on the phone page.
- **Satellite: [EOxCloudless](https://cloudless.eox.at) Sentinel-2 cloud-free mosaic**, EOX's free public
  WMTS endpoint. The screen uses it; the phone opens on the street map (labels help people find a place)
  with a Satellite button. **Licence (EOX FAQ and licence summary, read 01/12/2026):** the 2025 layer is
  CC BY-NC-SA 4.0, free for non-commercial use including education, and EOX bans commercial apps from
  pulling 2018+ layers off the public endpoint; the 2016 layer is CC BY 4.0 and allowed for any use at
  reasonable traffic. **Default `satYear: 2025`** because 2016 shows circular scene patches over open water
  (compared side by side off Scilly and the Caribbean). **Before any paid or commercial use, such as a paid
  course, set `satYear: 2016` in `config.js`** (one line) or buy a licence. The credit must stay visible on
  the map; Leaflet's attribution control carries it. 10 m pixels, native to about zoom 14.
- **Search: [Nominatim](https://nominatim.org)** under its
  [usage policy](https://operations.osmfoundation.org/policies/nominatim/): searches only when the person
  presses Find or Enter (no autocomplete, which the policy bans), one search per 1.5 s per phone, repeats
  cached, no reverse geocoding on a tap. The policy caps the whole app at one request a second; a room of
  about 15 people searching once or twice each stays well under it on average. Switch the service in
  `config.js` if OSMF ever asks.
- **Libraries from CDNs, pinned:** Leaflet 1.9.4 (unpkg), qrcode-generator 1.4.4 (jsDelivr).
- **Text limits:** place 40 characters, story 160. The screen re-checks every field, drops anything
  malformed, and writes text with `textContent` only.
- **One entry per phone:** the phone keeps a random id in localStorage; "Change my answers" re-sends with the
  same id and a later timestamp, and the screen keeps the latest.

## What it does and doesn't promise

- Anonymous to the room, not secret: nothing asks for a name, but the stories sit on a public relay for about
  12 hours under a guessable-if-known topic.
- Needs mobile data or wifi on the phones and on the screen PC. If the relay is down the screen shows
  "reconnecting"; the fallback is hands up and tell it.

## Checked

01/12/2026, locally at 1920 x 1080 and phone size: a phone entry (search, tap, both stories, send) read back
from the relay itself; a second entry posted while the screen was open arrived live (count 1 to 2); replay
on reload; the game's three steps per sailor and the chart view. See the live check notes in the commit log.

## Open

- Not yet run with a real room of phones on a classroom wifi.
