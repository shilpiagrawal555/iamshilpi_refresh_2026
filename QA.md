# QA Test Cases

Run locally: `python3 -m http.server 8934 --bind 127.0.0.1` → http://localhost:8934
Widths to test: **Desktop** (1440px), **Tablet** (~850px), **Large phone** (~600px), **Phone** (~375px). Chrome DevTools device toolbar (Cmd+Opt+M) works for the narrow ones; also try a real iPhone.

## Home page
- [ ] Header icons (X, LinkedIn, YouTube, Instagram, Telegram, GitHub) open the right profiles in a new tab
- [ ] Mail icon → "Email copied" message appears; pasting gives the right address (also try on phone)
- [ ] Resume link works *(known: not added yet)*
- [ ] Desktop: buttons on both sides, photo centered, nothing cut off
- [ ] Tablet: all 8 buttons fully visible, photo fits its column, no sideways scroll
- [ ] Phones: photo on top, then all 8 buttons below — same order at 600px and 375px
- [ ] Desktop: circle the cursor around the photo → face turns toward it in all 8 directions (incl. diagonals), smooth fade, no flicker
- [ ] Cursor over the photo → face looks straight ahead
- [ ] Move cursor out of the window or switch tabs → face resets to front
- [ ] Phones (or laptop with `?touch=1`): tap around the photo → face looks toward the tap, then back to front
- [ ] Phones: "psst… tap me" pill hops to a new corner on each tap, new text each time, gone after the 4th message; reload → starts again
- [ ] Phones: face glances around on its own every few seconds; scroll down to the buttons → it looks down at them
- [ ] Every button has its emoji, on home and in section pages; section title shows the same emoji
- [ ] Footer (social icons, then © + "Looking for my old site? →") shows on home only, not in sections/articles

## Sections
- [ ] Each of the 8 buttons opens its section with the right image + title
- [ ] Clicking the active button again returns to home
- [ ] Home icon returns to home from any section / article
- [ ] Desktop: picture + title stay pinned while the left button list scrolls
- [ ] Phones: image + title stay pinned while the list scrolls
- [ ] Empty section shows "No content available yet"

## Articles
- [ ] Clicking an article tile opens it; title, date and source shown once (no duplicate title)
- [ ] Long article scrolls inside the panel; "← Back to List" stays floating at the top
- [ ] Back to List returns to the section's list
- [ ] Links inside the article open in a new tab
- [ ] Tile with an external URL shows description + "Read full article →"
- [ ] iPhone Safari: bottom of the article isn't hidden behind the address bar

## Links & navigation
- [ ] URL changes as you navigate (`#write`, `#write/confirmation-bias`)
- [ ] Browser Back / Forward step through home → section → article correctly
- [ ] Paste an article link into a new tab → opens straight to that article
- [ ] Bad link (e.g. `#nope`, `#write/nope`) → falls back to home / the section list
- [ ] Browser tab title changes: "I write · IAMSHILPI", then the article's title
- [ ] Phone: rotate to landscape and back inside a section/article → layout redraws, nothing broken
- [ ] Tab shows the favicon (your photo)

## General
- [ ] All 8 section images + 9 face images look right (no black areas, not blurry)
- [ ] After deploying: paste the site URL into LinkedIn/WhatsApp → preview card shows title, description, photo
- [ ] No errors in the browser console (Cmd+Opt+J) on any page
- [ ] Resize desktop ↔ phone width on home page → layout adapts, nothing breaks
- [ ] Page loads quickly on a phone over mobile data
