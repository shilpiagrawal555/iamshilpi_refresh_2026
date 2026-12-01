# Website To-Do

Things to do before the site goes live. Tick each one off as it's done.

## 1. Add resume
- [ ] Add `resume.pdf` to the project root (the Resume link in the header currently 404s — `index.html:24`)
- [ ] Shilpi to provide the new resume PDF

## 2. Add content
Most entries in `data.js` are still placeholders.
- [x] **Write** — all 7 published posts brought over from the old site (draft "How I landed in Europe" left out)
- [ ] **Build** — replace "Project Name"
- [ ] **Paint** — expand the "restarted my painting journey" entry (add photos of paintings?)
- [ ] **Travel** — replace "Travel Destination"
- [ ] **Comedy** — replace "Comedy Show"
- [ ] **Dance** — replace "Dance Performance"
- [ ] **Read/Watch** — replace "Book or Movie Title"
- [ ] **Brag** — replace "Achievement Title"
- [ ] **Testimonials** — replace the 2 placeholders at the bottom of `data.js` (shown at the top of I brag)
- [ ] **Discuss links** — add `discuss: { linkedin, x }` to articles that were shared there
- [ ] Any section with nothing real yet: remove the placeholder (it will show "No content available yet")
- [ ] Clean up `content/write/confirmation-bias.html`:
  - [x] Remove stray `</div></div></div>` and the unclosed `Post-module--post__footer` block at the end (leftover from the old site)
  - [x] Remove the duplicate "Published 30 Dec 2024" line
  - [x] "Zohrenism" → "Zohnerism"
  - [x] "Would also advice" → "advise"

## 3. Bugs and other feedback

### Layout bugs
- [x] **Tablet width (769–1024px): right column cut off.** Columns + gaps add up to 930px (`styles.css:664`), so on narrower screens the right buttons run off-screen. *Confirmed in browser at 850px.*
- [x] **Tablet width: photo spills out of its column.** Photo box is fixed at 400px (`styles.css:291`) but the column is 350px.
- [x] **Mobile: photo/buttons order flips by width.** In the ≤768px block, `.sidebar-left { order: 2 }` (`styles.css:730`) is overridden by `order: 1` (`styles.css:781`), so 481–768px shows buttons above the photo while phones show the photo first.
- [x] **iPhone: bottom of content view cut off.** `calc(100vh - 70px)` (`styles.css:147-148`) ignores Safari's address bar — use `100dvh`.

### Performance
- [x] **Shrink images** *(done: 25MB → 3MB; full-size originals kept in `originals/`)* (~25MB total). E.g. `images/write.jpg` is 5MB at 4032×3024 but displays at ~300–400px. Resize to ~800px wide.
- [x] **Preload the face images** (`profile-left/right/up/down.jpg`) so the cursor-tracking effect doesn't flicker the first time.
- [x] **Remove unused files:** `profile-up-backup.jpg`, `images/build-backup.jpg`, `content/write/hello-world.html`. `profile.jpg` and `profile-front.jpg` are identical — keep one.

### Nice to have
- [x] **Working browser Back button + shareable links** (e.g. `#write/confirmation-bias`). Right now Back leaves the site and you can't link to one article.
- [x] **Link previews + favicon:** add a meta description, Open Graph tags (so links look good on Twitter/LinkedIn) and a tab icon.

- [x] **Footer link to old site** ("Looking for my old site? →" → `/old/`, next to the © line, home page only — works after launch)

## 4. Launch (do last — after content is in)
Current site: GitHub Pages, repo `shilpiagrawal555/shilpiagrawal555.github.io`, branch `master` (built Gatsby output; source on `myblog` branch).
- [ ] Move the current built site into `/old/` — rewrite its absolute links (`/posts/…` → `/old/posts/…`) and strip its Gatsby JS so it's plain static pages
- [ ] Put the new site at the repo root (keep the `CNAME` file = `iamshilpi.com`)
- [ ] Root `sw.js` that unregisters the old site's offline service worker + clears its caches — otherwise returning visitors keep seeing the old site
- [ ] `404.html` that redirects old post URLs to the same article on the new site (`/posts/covid/` → `/#write/covid` — slugs match), anything else to `/old/…`
- [ ] Don't upload `originals/`, `TODO.md`, `QA.md`
- [ ] Test the whole thing locally (new site, `/old`, redirects) before pushing
- [ ] Push to GitHub (Shilpi approves) → check live site + link previews

---

*To preview locally:* `python3 -m http.server 8934 --bind 127.0.0.1` then open http://localhost:8934 (opening `index.html` directly won't load articles).
