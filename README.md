# IAMSHILPI

My personal website: plain HTML, CSS and JavaScript, with no build step.

## Preview locally

```
python3 -m http.server 8934 --bind 127.0.0.1
```
Then open http://localhost:8934. Opening `index.html` directly won't load articles.
To try the phone "tap the photo" features on a laptop, add `?touch=1` to the address: http://localhost:8934/?touch=1

## Adding content

Everything listed in a section lives in **`data.js`**, one block per section
(`write`, `build`, `paint`, `travel`, `comedy`, `dance`, `readwatch`, `brag`).
Items show in the order you list them, so put the newest first.

```js
write: [
    {
        tag: "Article",                      // optional small label above the title (Article / Poem / Thread …)
        title: "My article title",           // required
        date: "30 Dec 2024",                 // optional
        source: "Originally on LinkedIn",    // optional; cards show it short ("LinkedIn"), the article page in full
        description: "One line for the card.", // a summary, not the first paragraph; cut off after 2 lines

        // Then ONE of these, for what opens when the tile is clicked:
        file: "content/write/my-article.html",   // a full article page on this site
        // url: "https://...",                   // a link elsewhere: the card opens it in a new tab, marked ↗
        // content: "<p>Short text…</p>",        // a short inline body

        // slug: "my-article"  // optional: the link becomes iamshilpi.com/#write/my-article

        // discuss: { linkedin: "https://...", x: "https://..." }
        //   optional: adds "💬 Discuss this on LinkedIn or X →" at the end of the article

        // thumbnail: "images/....jpg"  // optional: the card's 4:3 picture on the right.
        //   Without it the card shows the item's first image (for an article file:
        //   the first picture in the file); no image = text only
        // draft: true                  // hidden everywhere until you remove it (see ?preview=1)
    },
],
```

- **Full articles** are HTML files in `content/<section>/`. Plain `<p>`, `<h2>`, `<ul>`, `<img>`, `<a>` and similar tags are enough, and the site styles them.
  A first `<h1>` is removed automatically, because the title already shows above the article.
  Each article's shareable link is `#<section>/<file name without .html>`, e.g. `#write/confirmation-bias`.
- **Images inside articles** go in `content/<section>/` next to the article (or in `images/`).
  Resize them first: about 1200px on the long side keeps pages fast.
- **Any field you leave out** is simply not shown.
- **A section with no items** shows "No content available yet".

### Drafts and section intros
- `draft: true` hides an item everywhere: section pages, home page and direct links. Open http://localhost:8934/?preview=1 to see drafts.
- `sectionIntros` at the top of `data.js`: an optional one-line intro shown at the top of each section page (hidden while empty).

### Featured items and the home page
Every item has `featured: true` or `featured: false`. Featured items:
- **projects** (`build`): the first 3 show in the home page's left column, under the "I build stuff" tile
- **other brag items**: "Recognition", the first block below the fold (bold source, title, year, ↗ if it has a `url`)
- **testimonials** (brag, `type: "testimonial"`): up to 3 under "What people say"
- **photos** (paint, dance, standup, travel, `type: "photo"`): up to 4 under "Off the clock", captioned "[emoji] [section] · see all →"
- everywhere: sort to the top of their section page, with a "★ Featured" tag when the section also has non-featured items

A home block with nothing featured is hidden. To change what's on the home page, just flip the flags.

### Projects (I build stuff)
Project items use a different card: `thumbnail` (image path), `title`, `company`, `years`, and a one-line `outcome`, shown as "COMPANY · YEARS".
They can also have `file` / `description` like articles, for the page that opens when the card is clicked.

All cards are built in `card.js` (the shared Card component).

### Testimonials and photos
- **Testimonial** (in `brag`): `type: "testimonial"`, `quote`, `name`, `role` ("Role, Company"), optional `link` (their LinkedIn). They show as quote cards on I brag, under Recognition. Quote marks are added automatically. Ask people before using their words.
- **Photo** (in paint, dance, comedy, travel): `type: "photo"`, `image`, `title` (also the alt text), `date`, `place`, optional `description` (one line), optional `focus` (which part stays in the 4:5 crop, e.g. `"15% 50%"`). On the section page they're a normal card (photo as the thumbnail) that opens a page with the photo full size. More photos of the same item: `images: ["a.jpg", "b.jpg"]`.

There are placeholder entries of both (with `featured: false`) in `data.js` to copy from.
To preview the home page with the placeholders switched on, open http://localhost:8934/?preview=1 (it doesn't change `data.js`).

## Changing other things

| What | Where |
|---|---|
| Section names, banner photos, photo crop (`focus`) | `categoryData` at the top of `script.js` |
| Button emojis | `buttonEmoji` in `script.js` |
| Header (Work, Resume, email/LinkedIn/X), intro text, footer (other social icons) | `index.html` |
| "Currently: …" line under the intro (hidden while empty) | `siteSettings.currently` at the top of `data.js` |
| Face photos that follow the cursor | `profile*.jpg` (all 900×1200) |
| Phone "tap me" pill messages | `FACE_HINTS` in `script.js` |
| Link-preview image | `og-image.jpg` |

Full-size original photos are kept in `originals/`, which is not uploaded.

## Other docs
- `TODO.md`: what's left before launch, and the launch steps
- `QA.md`: the checklist to test the site
