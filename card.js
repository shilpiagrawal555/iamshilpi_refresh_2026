// Shared Card component - every card on the site is built here, so section
// pages and the home page always look the same.
//
//   cardHTML(item, { category, index, variant, showBadge, compact, label })
//     variant 'tile'        - THE card on every section page and the home "I build stuff" column:
//                             tag line, title, "DATE · SOURCE/PLACE" (projects: "COMPANY · YEARS"),
//                             description (projects: outcome) up to 3 lines, and on the right a
//                             4:3 thumbnail = the item's `thumbnail`, else its first image
//                             (compact: true - the home-page size, never with a thumbnail)
//     variant 'photo'       - home page "Off the clock" photo (label: "🎨 I paint")
//     variant 'quote'       - home page testimonial: quote, name, role
//     variant 'recognition' - home page Recognition: small source label, title, year, ↗
//
// Any field left out of data.js is just skipped.

// Drafts (`draft: true` in data.js) are hidden everywhere - add ?preview=1 to
// the address to see them.
const SHOW_DRAFTS = new URLSearchParams(location.search).has('preview');

function isVisibleItem(item) {
    return !!item && (!item.draft || SHOW_DRAFTS);
}

// Article slug: explicit `slug` in data.js, else the content file's name,
// else its position in the section's list (as written in data.js).
function getItemSlug(item, index) {
    if (item.slug) return item.slug;
    if (item.file) return item.file.split('/').pop().replace(/\.html?$/i, '');
    return String(index);
}

// External = only a `url` (LinkedIn, X…): the card opens it in a new tab, marked ↗
function isExternalItem(item) {
    return !item.file && !item.content && !!item.url && item.url !== '#';
}

function itemHref(item, index, category) {
    return isExternalItem(item)
        ? item.url
        : `#${category}/${encodeURIComponent(getItemSlug(item, index))}`;
}

function linkAttrs(item) {
    return isExternalItem(item) ? ' target="_blank" rel="noopener"' : '';
}

function escapeAttr(text) {
    return String(text || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

// Small labels above the title: the item's own tag and "★ Featured"
function cardLabelsHTML(item, showBadge) {
    const labels = [
        item.tag ? `<span class="item-tag">${item.tag}</span>` : '',
        showBadge && item.featured ? `<span class="item-tag item-badge">★ Featured</span>` : ''
    ].filter(Boolean);
    return labels.length ? `<span class="item-labels">${labels.join('')}</span>` : '';
}

// Cards show a short source ("iamshilpi.com"); the article page keeps the full text
function shortSource(item) {
    return (item.source || '').replace(/^originally\s+(?:published\s+)?on\s+/i, '');
}

// All of an item's own images: `images: [...]` and/or `image`
function itemImages(item) {
    return [...(Array.isArray(item.images) ? item.images : []), item.image].filter(Boolean);
}

// The picture a card shows: `thumbnail` if set, else the item's first image.
// (Articles kept in a file get their first <img> filled in after the list
// renders - see hydrateThumbnails.)
function thumbnailOf(item) {
    return item.thumbnail || itemImages(item)[0] || '';
}

// First <img> inside an article file, fetched once per file
const fileThumbCache = {};
function firstImageInFile(file) {
    if (!fileThumbCache[file]) {
        fileThumbCache[file] = fetch(file)
            .then(r => (r.ok ? r.text() : ''))
            .then(html => (html.match(/<img[^>]+src="([^"]+)"/i) || [])[1] || '')
            .catch(() => '');
    }
    return fileThumbCache[file];
}

// Cards for file-based items without their own thumbnail: add the file's first image
function hydrateThumbnails(root) {
    if (!root) return;
    root.querySelectorAll('.tile[data-thumb-file]').forEach(tile => {
        firstImageInFile(tile.dataset.thumbFile).then(src => {
            if (!src || tile.querySelector('.tile-thumb') || !document.contains(tile)) return;
            const img = document.createElement('img');
            img.className = 'tile-thumb';
            img.src = src;
            img.alt = '';
            img.loading = 'lazy';
            tile.appendChild(img);
            tile.classList.add('tile--has-thumb');
        });
    });
}

function yearOf(item) {
    return (String(item.date || '').match(/\b(19|20)\d{2}\b/) || [''])[0];
}

function cardHTML(item, { category, index, variant = 'tile', showBadge = true, compact = false, label = '' } = {}) {
    const external = isExternalItem(item);

    if (variant === 'quote') {
        const name = item.link
            ? `<a href="${item.link}" target="_blank" rel="noopener">${item.name || ''}</a>`
            : (item.name || '');
        // On home the card opens the "What people say" part of I brag
        // (script.js handles the click; data-scroll = where to land)
        const linkAttrs = category === 'brag'
            ? ` class="quote-card quote-card--link" data-href="#brag" data-scroll=".brag-quotes-block" data-name="${escapeAttr(item.name || '')}" role="link" tabindex="0" aria-label="${escapeAttr(`${item.name || ''}: read in I brag`)}"`
            : ' class="quote-card"';
        return `
            <figure${linkAttrs}>
                <blockquote>${item.quote || ''}</blockquote>
                <figcaption class="quote-person">
                    ${quotePhoto(item.name)}
                    <span class="quote-who">
                    <span class="quote-name">${name}</span>
                    ${item.role ? `<span class="quote-role">${item.role}</span>` : ''}
                    ${item.context ? `<span class="quote-context">${item.context}</span>` : ''}
                    </span>
                </figcaption>
            </figure>
        `;
    }

    if (variant === 'photo') {
        const alt = escapeAttr(item.title || item.alt || item.description);
        const img = `<img src="${thumbnailOf(item)}" alt="${alt}" loading="lazy"${item.focus ? ` style="object-position: ${item.focus}"` : ''}>`;
        // Home page "Off the clock": links to its section
        if (label) {
            return `
            <a class="photo-card" href="#${category}">
                ${img}
                <span class="photo-caption"><span class="photo-label">${label}</span><span class="photo-arrow" aria-hidden="true">→</span></span>
                ${item.description ? `<span class="photo-description">${item.description}</span>` : ''}
            </a>`;
        }
        return '';
    }

    if (variant === 'recognition') {
        const year = yearOf(item);
        const text = `
                ${item.source ? `<span class="recognition-source">${item.source}</span>` : ''}
                <span class="recognition-title">${item.title || ''}</span>
                ${item.note ? `<span class="recognition-note">“${item.note}”</span>` : ''}
                ${year ? `<span class="recognition-year">${year}</span>` : ''}
                ${external ? `<a class="recognition-ext" href="${item.url}" target="_blank" rel="noopener">${item.linkLabel || `Read the ${item.source || ''} article`.replace('  ', ' ')} ↗</a>` : ''}`;
        // with pictures: a swipeable strip of them above the text
        const pics = item.images || (item.image ? [item.image] : []);
        const body = pics.length
            ? `${photoStripHTML(pics, 'recognition-strip')}<span class="recognition-text">${text}</span>`
            : text;
        const cls = `recognition-card${pics.length ? ' recognition-card--image' : ''}`;
        // The card itself opens the section on this site (e.g. I brag); only the
        // "Read the … article ↗" link inside it goes out, in a new tab.
        // (A div, not a link: the external link can't sit inside another link,
        // and the picture strip must stay swipeable. script.js handles the click.)
        return `<div class="${cls} recognition-card--link" data-href="#${category}" role="link" tabindex="0" aria-label="${(item.title || '').replace(/"/g, '&quot;')}: see ${getCategoryName(category)}">${body}</div>`;
    }

    // 'tile'
    const isProject = !!(item.company || item.years || item.outcome);
    const isQuote = item.type === 'testimonial';
    const title = isQuote ? (item.name || '') : (item.title || item.alt || '');
    const metaParts = isProject ? [item.company, item.years]
        : isQuote ? [item.role]
        : [item.date, item.place || shortSource(item)];
    const meta = metaParts.filter(Boolean).join(' · ');
    const description = isProject ? (item.outcome || '')
        : isQuote ? (item.quote ? `“${item.quote}”` : '')
        : (item.description || '');
    // home-page tiles (compact) never show a thumbnail; section pages do
    const thumbSrc = compact ? '' : thumbnailOf(item);
    const classes = ['content-item', 'tile',
        compact ? 'tile--compact project-card project-card--compact' : '',
        thumbSrc ? 'tile--has-thumb' : ''].filter(Boolean).join(' ');
    // article in a file, no thumbnail of its own: its first image is added after rendering
    const fileAttr = !compact && !thumbSrc && item.file ? ` data-thumb-file="${escapeAttr(item.file)}"` : '';
    return `
        <a class="${classes}" href="${itemHref(item, index, category)}"${linkAttrs(item)}${fileAttr}>
            <span class="tile-body${compact ? ' project-card-body' : ''}">
                ${cardLabelsHTML(item, showBadge)}
                <span class="item-title">${title}</span>
                ${meta || external ? `<span class="item-meta-line">${meta}${external ? `${meta ? ' ' : ''}↗` : ''}</span>` : ''}
                ${description ? `<span class="item-description">${description}</span>` : ''}
            </span>
            ${thumbSrc ? `<img class="tile-thumb" src="${thumbSrc}" alt="" loading="lazy">` : ''}
        </a>
    `;
}

// Featured first, otherwise in data.js order. Each item keeps its original
// index, so links (#section/slug) never change.
function featuredFirst(entries) {
    return [...entries].sort((a, b) => (b.item.featured ? 1 : 0) - (a.item.featured ? 1 : 0));
}

// A section's page: an optional one-line intro (sectionIntros in data.js),
// then ONE list of tiles - featured first, drafts skipped. "★ Featured" only
// shows when the section has both featured and non-featured items.
function sectionCardsHTML(category, items) {
    if (category === 'paint' && typeof paintings !== 'undefined') return paintingsHTML();
    if (category === 'readwatch' && typeof readWatch !== 'undefined') return readWatchHTML();
    if (category === 'comedy' && typeof standup !== 'undefined') return standupHTML();
    if (category === 'dance' && typeof dance !== 'undefined') return danceHTML();
    if (category === 'brag' && typeof bragPage !== 'undefined') return bragHTML();
    if (category === 'travel' && typeof travel !== 'undefined') return travelHTML();
    const entries = featuredFirst(items.map((item, index) => ({ item, index })).filter(({ item }) => isVisibleItem(item)));
    const featuredCount = entries.filter(({ item }) => item.featured).length;
    const showBadge = featuredCount > 0 && featuredCount < entries.length;
    const html = [];

    const intro = (typeof sectionIntros !== 'undefined' && sectionIntros[category] || '').trim();
    if (intro) html.push(`<p class="section-intro">${intro}</p>`);

    if (entries.length) {
        html.push(`<div class="tile-list">${entries.map(({ item, index }) =>
            cardHTML(item, { category, index, variant: 'tile', showBadge })).join('')}</div>`);
    }
    return html.join('');
}

// How many items a section shows (drafts don't count)
function visibleCount(category) {
    if (category === 'paint' && typeof paintings !== 'undefined') return paintings.length;
    if (category === 'readwatch' && typeof readWatch !== 'undefined') return readWatch.sections.length;
    if (category === 'comedy' && typeof standup !== 'undefined') return 1;
    if (category === 'dance' && typeof dance !== 'undefined') return 1;
    if (category === 'brag' && typeof bragPage !== 'undefined') return 1;
    if (category === 'travel' && typeof travel !== 'undefined') return travel.length;
    return (contentData[category] || []).filter(isVisibleItem).length;
}


// I paint page: no cards, nothing clickable.
//  - a plain painting: one tile; every tile has the same picture area, with the
//    painting fitted whole inside it (white space around), caption underneath
//  - a painting with progress photos or an extra photo: one wide tile across
//    both columns, full images side by side (finished first, then the steps /
//    extra photo); scrolls sideways if they don't fit, stacks on phones
function paintingsHTML() {
    const src = name => paintingsFolder + name;
    const clean = text => (text || '').trim();
    const img = (name, alt) => `<img src="${src(name)}" alt="${escapeAttr(alt || 'A painting by Shilpi')}" loading="lazy">`;

    return `<div class="paintings">${paintings.map(p => {
        const caption = clean(p.caption);
        const steps = p.progress || [];
        if (!steps.length && !p.extra) {
            return `
            <figure class="painting">
                <div class="painting-frame">${img(p.image, caption)}</div>
                ${caption ? `<figcaption>${caption}</figcaption>` : ''}
            </figure>`;
        }
        const shots = [
            { name: p.image, label: steps.length ? 'Finished' : '', alt: caption },
            ...steps.map((name, i) => ({ name, label: 'Work in progress', alt: `${caption} (in progress)` })),
            ...(p.extra ? [{ name: p.extra.image, label: clean(p.extra.caption), alt: clean(p.extra.caption) }] : [])
        ];
        return `
            <figure class="painting painting--wide">
                <div class="painting-row" tabindex="0" aria-label="Photos of this painting">${shots.map(s => `
                    <div class="painting-shot">
                        ${img(s.name, s.alt)}
                        ${s.label ? `<span class="painting-shot-label">${s.label}</span>` : ''}
                    </div>`).join('')}
                </div>
                ${caption ? `<figcaption>${caption}</figcaption>` : ''}
            </figure>`;
    }).join('')}
    </div>`;
}


// I read/watch page: one white tile per section (heading + paragraphs and/or
// a list of books), then the Goodreads / IMDb buttons - the only links here.
function readWatchHTML() {
    const stars = n => n ? `<span class="book-stars" role="img" aria-label="${n} out of 5 stars">${'★'.repeat(n)}<span class="book-stars-empty">${'★'.repeat(5 - n)}</span></span>` : '';
    const book = b => `
        <li class="book">
            ${b.cover ? `<img class="book-cover" src="${readWatchCovers}${b.cover}" alt="" loading="lazy" onerror="this.remove()">` : ''}
            <div class="book-body">
                <span class="book-title">${b.title}</span>
                <span class="book-author">${b.author}</span>
                ${stars(b.stars)}
                ${b.note ? `<span class="book-note">${b.note}</span>` : ''}
            </div>
        </li>`;
    const sections = readWatch.sections.map(sec => `
        <section class="rw-section">
            <h2 class="rw-heading">${sec.heading}</h2>
            ${(sec.text || []).map(t => `<p class="rw-text">${t}</p>`).join('')}
            ${sec.books && sec.books.length ? `<ul class="book-list">${sec.books.map(book).join('')}</ul>` : ''}
            ${(sec.watch || []).filter(w => w.items && w.items.length).map(w => `
                <h3 class="rw-subheading">${w.heading}</h3>
                <ul class="watch-list">${w.items.map(t => `
                    <li class="watch-item">
                        <span class="watch-body">
                            <span class="watch-title">${t.title}</span>
                            <span class="watch-meta">${[t.type, t.year].filter(Boolean).join(' · ')}</span>
                        </span>
                        <span class="watch-rating" aria-label="Rated ${t.rating} out of 10">★ ${t.rating}/10</span>
                    </li>`).join('')}
                </ul>`).join('')}
        </section>`).join('');
    const links = [
        ['All my reviews on Goodreads', readWatch.links.goodreads],
        ['Everything I have rated on IMDb', readWatch.links.imdb]
    ].filter(([, url]) => url && url.trim())
     .map(([label, url]) => `<a class="rw-button" href="${escapeAttr(url)}" target="_blank" rel="noopener">${label} ↗</a>`).join('');
    return `<div class="readwatch">${sections}${links ? `<div class="rw-links">${links}</div>` : ''}</div>`;
}


// I do standup comedy page: video tile (YouTube, plus Instagram beside it when
// set) with the stage photos as an even strip underneath, then the story,
// then "Read the full story on LinkedIn". Photos enlarge on click.
function standupHTML() {
    const s = standup;
    const yt = (s.youtube || '').trim();
    const ig = (s.instagram || '').trim().replace(/\/?(\?.*)?$/, '');
    const videos = [
        yt ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}" title="Shilpi doing stand-up comedy" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '',
        ig ? `<div class="video-frame video-frame--reel"><iframe src="${escapeAttr(ig)}/embed" title="Stand-up clip on Instagram" loading="lazy" allowfullscreen></iframe></div>` : ''
    ].filter(Boolean);
    const photos = (s.photos || []).filter(p => p.image).map(p => {
        const cap = (p.caption || '').trim();
        return `
            <figure class="standup-photo">
                <button type="button" class="photo-zoom-btn" data-full="${standupFolder}${p.image}" aria-label="Enlarge photo${cap ? `: ${escapeAttr(cap)}` : ''}">
                    <img src="${standupFolder}${p.image}" alt="${escapeAttr(cap || 'Shilpi on stage')}" loading="lazy"${p.focus ? ` style="object-position: ${escapeAttr(p.focus)}"` : ''}>
                </button>
                ${cap ? `<figcaption>${cap}</figcaption>` : ''}
            </figure>`;
    }).join('');
    return `
        <div class="standup">
            ${s.intro ? `<p class="section-intro">${s.intro}</p>` : ''}
            ${videos.length || photos ? `
            <section class="rw-section standup-media">
                ${videos.length ? `<div class="standup-videos standup-videos--${videos.length}">${videos.join('')}</div>` : ''}
                ${photos ? `<div class="standup-photos">${photos}</div>` : ''}
            </section>` : ''}
            ${(s.sections || []).map(sec => `
            <section class="rw-section">
                <h2 class="rw-heading">${sec.heading}</h2>
                <p class="rw-text">${sec.text}</p>
            </section>`).join('')}
            ${s.linkedin ? `<a class="standup-more" href="${escapeAttr(s.linkedin)}" target="_blank" rel="noopener">Read the full story on LinkedIn ↗</a>` : ''}
        </div>`;
}

// Click-to-enlarge for photos (button.photo-zoom-btn with data-full)
document.addEventListener('click', e => {
    // article pictures marked class="zoomable" open full size too, as a
    // detailed view you can scroll around in
    const zoomImg = e.target.closest('img.zoomable');
    const btn = e.target.closest('.photo-zoom-btn') || zoomImg;
    if (!btn) return;
    let dlg = document.getElementById('photoZoom');
    if (!dlg) {
        dlg = document.createElement('dialog');
        dlg.id = 'photoZoom';
        dlg.className = 'photo-zoom';
        dlg.innerHTML = '<img alt=""><button type="button" class="photo-zoom-close" aria-label="Close">×</button>';
        // click anywhere (or Esc) closes; in the detailed view only the × and
        // the dark backdrop close it, so people can click/drag around the picture
        dlg.addEventListener('click', ev => {
            if (!dlg.classList.contains('photo-zoom--detail') || ev.target === dlg || ev.target.closest('.photo-zoom-close')) dlg.close();
        });
        document.body.appendChild(dlg);
    }
    const img = dlg.querySelector('img');
    img.src = zoomImg ? zoomImg.currentSrc || zoomImg.src : btn.dataset.full;
    img.alt = zoomImg ? zoomImg.alt : (btn.querySelector('img')?.alt || '');
    dlg.classList.toggle('photo-zoom--detail', !!zoomImg);
    dlg.showModal();
    dlg.scrollTo(0, 0);
});


// I dance page: YouTube performances (first one large, the rest side by
// side), then the reels as a grid of portrait videos that play on the page.
function danceHTML() {
    const yt = (dance.youtube || []).filter(v => v.id);
    const reels = dance.reels || [];
    const ytHTML = yt.map(v => `
        <figure class="dance-video">
            <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}" title="${escapeAttr(v.caption || 'Shilpi dancing')}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
            ${v.caption ? `<figcaption>${v.caption}</figcaption>` : ''}
        </figure>`).join('');
    const reelHTML = reels.map(name => `
        <video class="dance-reel" src="${danceFolder}${name}.mp4" poster="${danceFolder}${name}.jpg" controls playsinline preload="none" aria-label="Dance reel"></video>`).join('');
    return `
        <div class="standup">
            ${yt.length ? `
            <section class="rw-section">
                <h2 class="rw-heading">On stage</h2>
                <div class="dance-videos">${ytHTML}</div>
            </section>` : ''}
            ${reels.length ? `
            <section class="rw-section">
                <h2 class="rw-heading">Reels</h2>
                <div class="dance-reels">${reelHTML}</div>
            </section>` : ''}
        </div>`;
}

// Only one reel plays at a time
document.addEventListener('play', e => {
    if (!e.target.matches || !e.target.matches('video.dance-reel')) return;
    document.querySelectorAll('video.dance-reel').forEach(v => { if (v !== e.target) v.pause(); });
}, true);


// A row of pictures at one shared height, each whole (never cropped).
// If they don't all fit, the row scrolls sideways and snaps picture by picture
// (on phones the next one peeks in from the right, so it reads as swipeable).
// On wider screens they share the full width instead (no scrolling): each
// grows in proportion to its width/height ratio (ar), so heights match.
const RECOGNITION_PICS = {
    'inc42-shilpi.jpg': { ar: 0.995, alt: "Inc42's 50 Coolest Women in India's Product Ecosystem card: Shilpi Agrawal, Product manager, ShareChat" },
    'inc42-coolest-women.jpg': { ar: 1.912, alt: "Inc42's The Coolest Women in India's Product Ecosystem: a grid of the women named" }
};
function photoStripHTML(srcs, cls) {
    return `<span class="${cls}">${srcs.map(src => {
        const pic = RECOGNITION_PICS[src.split('/').pop()] || { ar: 1.5, alt: '' };
        return `<img src="${src}" alt="${pic.alt}" style="--ar: ${pic.ar}" loading="lazy" draggable="false">`;
    }).join('')}</span>`;
}

// "More things I'm proud of": one tile per item (see proudTiles in data.js).
// A tile with href opens that page on the site; its buttons open in a new tab.
function proudTileHTML(t, isPart = false) {
    const tag = isPart ? 'h4' : 'h3';
    const media = [
        t.image ? (t.imageUrl
            ? `<a class="proud-image-link" href="${escapeAttr(t.imageUrl)}" target="_blank" rel="noopener" aria-label="${escapeAttr(t.title)} (opens in a new tab)"><img class="proud-image${t.portrait ? ' proud-image--portrait' : ''}" src="${t.image}" alt="" loading="lazy"></a>`
            : `<img class="proud-image${t.portrait ? ' proud-image--portrait' : ''}" src="${t.image}" alt="" loading="lazy">`) : '',
        t.gallery ? `<div class="proud-gallery">${t.gallery.map(src => `<img src="${src}" alt="A review on Topmate" loading="lazy">`).join('')}</div>` : '',
        t.youtube ? `<div class="proud-video"><iframe src="https://www.youtube-nocookie.com/embed/${t.youtube}" title="${escapeAttr(t.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>` : '',
        t.embed ? `<div class="proud-embed${t.embedTall ? ' proud-embed--tall' : ''}"><iframe src="${t.embed}" title="${escapeAttr(t.title)}" loading="lazy" allowfullscreen></iframe></div>` : ''
    ].join('');
    const links = (t.links || []).map(l =>
        `<a class="recognition-ext" href="${escapeAttr(l.url)}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('');
    const cards = (t.cards || []).length
        ? `${t.carousel ? '<div class="proud-carousel">' : ''}<div class="proud-cards${t.carousel ? ' proud-cards--carousel' : ''}${t.carousel === 'small' ? ' proud-cards--small' : ''}">${t.cards.map(c => `
            ${c.url ? `<a class="proud-card" href="${escapeAttr(c.url)}" target="_blank" rel="noopener">` : '<div class="proud-card">'}
                <span class="proud-card-pic"><img src="${c.image}" alt="" loading="lazy"></span>
                <span class="proud-card-caption">${c.caption}${c.url ? ' <span aria-hidden="true">↗</span>' : ''}</span>
            ${c.url ? '</a>' : '</div>'}`).join('')}</div>${t.carousel ? `
            <button type="button" class="carousel-btn carousel-prev" aria-label="Previous photo">‹</button>
            <button type="button" class="carousel-btn carousel-next" aria-label="Next photo">›</button>
            </div>` : ''}` : '';
    const parts = (t.parts || []).length
        ? `<div class="proud-parts proud-parts--${t.parts.length}">${t.parts.map(p => proudTileHTML(p, true)).join('')}</div>` : '';
    const body = `
        ${media && !parts ? media : ''}
        ${t.kicker || t.title || t.text || t.quote || links ? `<div class="proud-text">
            ${t.kicker ? `<span class="proud-kicker">${t.kicker}</span>` : ''}
            ${t.title ? `<${tag} class="proud-title">${t.title}${t.href ? ' <span class="proud-arrow" aria-hidden="true">→</span>' : ''}</${tag}>` : ''}
            ${t.text ? `<p class="proud-desc">${t.text}</p>` : ''}
            ${t.quote ? `<blockquote class="proud-quote">“${t.quote}”${t.quoteBy ? `<cite>${t.quoteBy}</cite>` : ''}</blockquote>` : ''}
            ${links ? `<div class="proud-links">${links}</div>` : ''}
        </div>` : ''}
        ${cards}
        ${parts}`;
    const cls = `${isPart ? 'proud-part' : 'proud-tile'}${isPart && (t.image || t.youtube || t.embed) ? ' has-media' : ''}${t.href ? ' proud-link' : ''}${(t.image || t.youtube || t.embed) && !parts ? ' has-media' : ''}`;
    return t.href
        ? `<div class="${cls}" data-href="${t.href}" role="link" tabindex="0" aria-label="${escapeAttr(t.title)}">${body}</div>`
        : `<div class="${cls}">${body}</div>`;
}

// Small round profile photo next to a recommender's name (from LinkedIn)
const QUOTE_PHOTOS = {
    'Kunal Jain': 'content/brag/media/kunal-jain.jpg',
    'Nikhil Dixit': 'content/brag/media/nikhil-dixit.jpg'
};
function quotePhoto(name) {
    const src = QUOTE_PHOTOS[(name || '').trim()];
    return src ? `<img class="quote-photo" src="${src}" alt="" width="44" height="44" loading="lazy">` : '';
}

// I brag page: recognition card, recommendations (2 side by side, stacked on
// phones), then "More things I'm proud of".
function bragHTML() {
    const b = bragPage;
    const r = b.recognition;
    const recHTML = r ? `
        <section class="brag-award-block">
        <h2 class="brag-block-heading">Recognition</h2>
        <div class="rw-section brag-award">
            ${r.images ? photoStripHTML(r.images, 'recognition-strip recognition-strip--large') : ''}
            <div class="brag-award-row">
            <div class="brag-award-body">
                <h2 class="brag-award-title">${r.title}</h2>
                ${r.meta ? `<span class="brag-award-meta">${r.meta}</span>` : ''}
                ${r.note ? `<p class="recognition-note">“${r.note}”</p>` : ''}
                ${r.link ? `<a class="recognition-ext" href="${escapeAttr(r.link)}" target="_blank" rel="noopener">Read the Inc42 article ↗</a>` : ''}
            </div>
            </div>
        </div>
        </section>` : '';
    const quotes = (b.quotes || []).map(q => `
        <figure class="brag-quote">
            <blockquote class="brag-quote-text">${q.full || q.highlight || ''}</blockquote>
            <figcaption>
                <span class="quote-person">
                ${quotePhoto(q.name)}
                <span class="quote-who">
                <span class="brag-quote-name">${q.name}</span>
                ${q.role ? `<span class="brag-quote-role">${q.role}</span>` : ''}
                ${q.context ? `<span class="brag-quote-context">${q.context}</span>` : ''}
                </span>
                </span>
                ${q.link || b.quotesLink ? `<a class="recognition-ext" href="${escapeAttr(q.link || b.quotesLink)}" target="_blank" rel="noopener">Read on LinkedIn ↗</a>` : ''}
            </figcaption>
        </figure>`).join('');
    const proud = b.proudTiles || [];
    return `
        <div class="standup">
            ${recHTML}
            ${quotes ? `
            <section class="brag-quotes-block">
                <h2 class="brag-block-heading">What people say</h2>
                <div class="brag-quotes">${quotes}</div>
            </section>` : ''}
            ${proud.length ? `
            ${proud.map(t => `
            <section class="proud-block">
                ${t.heading ? `<h2 class="brag-block-heading">${t.heading}</h2>` : ''}
                <div class="proud-tiles">${proudTileHTML(t)}</div>
            </section>`).join('')}` : ''}
        </div>`;
}


// I travel page: a white tile per place - heading, when, optional line - and
// its photos in an even grid (click to enlarge).
// I travel, top: "In the air" - flights logged on Flighty (since 2025), as a
// passport card + stats in the site's own style, fun facts, and the detailed
// Flighty cards in a swipeable row. Past flights only.
function flightyHTML() {
    const F = 'content/travel/media/';
    const stats = [
        ['✈️', '38', 'flights', '25 international'],
        ['🌍', '16', 'countries', '7 in Asia, 6 in Europe'],
        ['📏', '1,11,821 km', 'flown', '2.8× around the Earth'],
        ['⏱️', '6d 15h', 'in the air', 'about 4h a flight'],
        ['🛫', '25', 'airports', 'BLR most: 21 times'],
        ['🏷️', '13', 'airlines', 'IndiGo most: 10 flights']
    ];
    const facts = [
        ['Longest flight', 'Lisbon → San Francisco', '11h 57m'],
        ['Shortest flight', 'Brussels → Copenhagen', '1h 18m'],
        ['Most flights on', 'Sundays', '12 of 38']
    ];
    const cards = [
        ['flighty-distance', 'distance, and the shortest and longest flights by distance'],
        ['flighty-time', 'time in the air'],
        ['flighty-countries', 'countries and continents'],
        ['flighty-airports', 'most-visited airports'],
        ['flighty-airlines', 'airlines I flew most'],
        ['flighty-weekday', 'flights by day of the week']
    ];
    return `
        <section class="rw-section flighty">
            <div class="flighty-head">
                <h2 class="rw-heading">In the air</h2>
                <span class="flighty-sub">Flights I’ve logged on Flighty since 2025</span>
            </div>
            <div class="flighty-top">
                <button type="button" class="photo-zoom-btn flighty-passport" data-full="${F}flighty-passport.jpg" aria-label="Enlarge my Flighty passport">
                    <img src="${F}flighty-passport.jpg" alt="My Flighty passport: a world map of my routes, flags of 16 countries, 38 flights, 1,11,821 km" loading="lazy">
                </button>
                <div class="flighty-stats">${stats.map(([e, n, l, d]) => `
                    <div class="flighty-stat">
                        <span class="flighty-num"><span aria-hidden="true">${e}</span> ${n}</span>
                        <span class="flighty-label">${l}</span>
                        <span class="flighty-detail">${d}</span>
                    </div>`).join('')}
                </div>
            </div>
            <div class="flighty-facts">${facts.map(([k, v, d]) => `
                <div class="flighty-fact"><span class="flighty-fact-k">${k}</span><span class="flighty-fact-v">${v}</span><span class="flighty-fact-d">${d}</span></div>`).join('')}
            </div>
            <div class="flighty-cards" tabindex="0" aria-label="More from my Flighty stats: scroll sideways">${cards.map(([f, cap]) => `
                <figure class="flighty-card">
                    <button type="button" class="photo-zoom-btn" data-full="${F}${f}.jpg" aria-label="Enlarge: ${cap}">
                        <img src="${F}${f}.jpg" alt="Flighty stats: ${cap}" loading="lazy">
                    </button>
                    <figcaption>${cap}</figcaption>
                </figure>`).join('')}
            </div>
        </section>`;
}

function travelHTML() {
    return `<div class="standup">${flightyHTML()}${travel.map(t => `
        <section class="rw-section travel-place">
            <h2 class="rw-heading travel-heading">${t.place}${t.when ? ` <span class="travel-when">${t.when}</span>` : ''}</h2>
            ${t.line ? `<p class="rw-text">${t.line}</p>` : ''}
            <div class="travel-photos travel-photos--${(t.photos || []).length}">${(t.photos || []).map(p => {
                const name = typeof p === 'string' ? p : p.image;
                const cap = typeof p === 'string' ? '' : (p.caption || '').trim();
                return `
                <figure class="standup-photo">
                    <button type="button" class="photo-zoom-btn" data-full="${travelFolder}${name}.jpg" aria-label="Enlarge photo: ${escapeAttr(cap || t.place)}">
                        <img src="${travelFolder}${name}.jpg" alt="${escapeAttr(cap || `Shilpi in ${t.place}`)}" loading="lazy">
                    </button>
                    ${cap ? `<figcaption>${cap}</figcaption>` : ''}
                </figure>`;
            }).join('')}
            </div>
        </section>`).join('')}
    </div>`;
}
