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
        return `
            <figure class="quote-card">
                <blockquote>${item.quote || ''}</blockquote>
                <figcaption>
                    <span class="quote-name">${name}</span>
                    ${item.role ? `<span class="quote-role">${item.role}</span>` : ''}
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
                <span class="photo-caption">${label} · <span class="photo-see-all">see all →</span></span>
                ${item.description ? `<span class="photo-description">${item.description}</span>` : ''}
            </a>`;
        }
        return '';
    }

    if (variant === 'recognition') {
        const year = yearOf(item);
        const body = `
                ${item.source ? `<span class="recognition-source">${item.source}</span>` : ''}
                <span class="recognition-title">${item.title || ''}</span>
                ${year || external ? `<span class="recognition-year">${year}${external ? `${year ? ' ' : ''}↗` : ''}</span>` : ''}`;
        // Links only when there's somewhere to go: a url, or a page on this site
        return external || item.file || item.content
            ? `<a class="recognition-card" href="${itemHref(item, index, category)}"${linkAttrs(item)}>${body}</a>`
            : `<div class="recognition-card">${body}</div>`;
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
    return (contentData[category] || []).filter(isVisibleItem).length;
}


// I paint page: no cards, nothing to click except the progress thumbnails.
// Each painting whole (never cropped) in a white frame, caption underneath;
// an optional "From sketch to finish" row; an optional smaller extra photo.
// 2 columns on desktop, 1 on phones (styles.css).
function paintingsHTML() {
    const src = name => paintingsFolder + name;
    const thumb = name => paintingsFolder + name.replace(/\.jpg$/, '-thumb.jpg');
    const caption = text => (text || '').trim();
    const figure = (name, text, cls) => `
        <figure class="${cls}">
            <img src="${src(name)}" alt="${escapeAttr(caption(text) || 'A painting by Shilpi')}" loading="lazy">
            ${caption(text) ? `<figcaption>${caption(text)}</figcaption>` : ''}
        </figure>`;
    const progressHTML = p => {
        if (!p.progress || !p.progress.length) return '';
        const steps = [...p.progress, p.image];
        return `
            <div class="painting-progress">
                <span class="painting-progress-label">From sketch to finish</span>
                <div class="painting-progress-row">${steps.map((name, i) => `
                    <button type="button" class="painting-progress-thumb" data-full="${src(name)}"
                        aria-label="${i === steps.length - 1 ? 'Finished painting' : `Step ${i + 1}`}: enlarge">
                        <img src="${thumb(name)}" alt="" loading="lazy">
                    </button>`).join('')}
                </div>
            </div>`;
    };
    return `<div class="paintings">${paintings.map(p => `
        <div class="painting">
            ${figure(p.image, p.caption, 'painting-main')}
            ${progressHTML(p)}
            ${p.extra ? figure(p.extra.image, p.extra.caption, 'painting-extra') : ''}
        </div>`).join('')}
    </div>`;
}

// Enlarge a progress thumbnail (the only clickable thing on the I paint page)
document.addEventListener('click', e => {
    const btn = e.target.closest('.painting-progress-thumb');
    if (!btn) return;
    let dlg = document.getElementById('paintingZoom');
    if (!dlg) {
        dlg = document.createElement('dialog');
        dlg.id = 'paintingZoom';
        dlg.className = 'painting-zoom';
        dlg.innerHTML = '<img alt=""><button type="button" class="painting-zoom-close" aria-label="Close">×</button>';
        dlg.addEventListener('click', () => dlg.close()); // click anywhere (or Esc) closes
        document.body.appendChild(dlg);
    }
    const img = dlg.querySelector('img');
    img.src = btn.dataset.full;
    img.alt = btn.getAttribute('aria-label').replace(/: enlarge$/, '');
    dlg.showModal();
});
