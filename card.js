// Shared Card component - every card on the site is built here, so section
// pages and the home page always look the same.
//
//   cardHTML(item, { category, index, variant, showBadge, compact, label })
//     variant 'tile'        - the text tile (build, write, read/watch, brag, home "I build stuff"):
//                             tag line, title, "DATE · SOURCE" (projects: "COMPANY · YEARS"),
//                             description (projects: outcome) up to 3 lines, and a 4:3
//                             thumbnail on the right if the item has `thumbnail` / `image`
//                             (compact: true - the smaller home-page version)
//     variant 'quote'       - testimonial: quote, name (links to LinkedIn if given), role
//     variant 'photo'       - polaroid: 4:5 photo in a white frame with the caption inside
//                             (label: "🎨 I paint" -> the home-page version, captioned
//                             "🎨 I paint · see all →" and linking to its section;
//                             without it - section page: title, "DATE · PLACE", description,
//                             and a click opens the lightbox)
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
        const img = `<img src="${item.image}" alt="${alt}" loading="lazy"${item.focus ? ` style="object-position: ${item.focus}"` : ''}>`;
        // Home page "Off the clock": links to its section
        if (label) {
            return `
            <a class="photo-card" href="#${category}">
                ${img}
                <span class="photo-caption">${label} · <span class="photo-see-all">see all →</span></span>
                ${item.description ? `<span class="photo-description">${item.description}</span>` : ''}
            </a>`;
        }
        // Section page: everything inside the frame; a click opens the lightbox
        const meta = [item.date, item.place].filter(Boolean).join(' · ');
        const caption = (item.title || meta || item.description || cardLabelsHTML(item, showBadge)) ? `
                <span class="polaroid-caption">
                    ${cardLabelsHTML(item, showBadge)}
                    ${item.title ? `<span class="polaroid-title">${item.title}</span>` : ''}
                    ${meta ? `<span class="polaroid-meta">${meta}</span>` : ''}
                    ${item.description ? `<span class="polaroid-description">${item.description}</span>` : ''}
                </span>` : '';
        return `
            <button type="button" class="photo-card photo-open"
                    data-title="${escapeAttr(item.title)}" data-meta="${escapeAttr(meta)}" data-description="${escapeAttr(item.description)}"
                    aria-label="Open photo${alt ? ': ' + alt : ''}">
                ${img}
                ${caption}
            </button>`;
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
    const metaParts = isProject
        ? [item.company, item.years]
        : [item.date, shortSource(item)];
    const meta = metaParts.filter(Boolean).join(' · ');
    const description = isProject ? (item.outcome || '') : (item.description || '');
    const thumbSrc = item.thumbnail || item.image || '';
    const classes = ['content-item', 'tile',
        compact ? 'tile--compact project-card project-card--compact' : '',
        thumbSrc ? 'tile--has-thumb' : ''].filter(Boolean).join(' ');
    return `
        <a class="${classes}" href="${itemHref(item, index, category)}"${linkAttrs(item)}>
            <span class="tile-body${compact ? ' project-card-body' : ''}">
                ${cardLabelsHTML(item, showBadge)}
                <span class="item-title">${item.title || ''}</span>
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

// A section's page:
//   optional one-line intro (sectionIntros in data.js)
//   photo sections - polaroid grid (items with type: "photo"), then any text tiles
//   I brag         - Recognition tiles, then testimonial quote tiles
//   everything else - one column of tiles
// Drafts are skipped; featured items come first.
function sectionCardsHTML(category, items) {
    const entries = items.map((item, index) => ({ item, index })).filter(({ item }) => isVisibleItem(item));
    const ofType = type => featuredFirst(entries.filter(({ item }) => (item.type || '') === type));
    const html = [];

    const intro = (typeof sectionIntros !== 'undefined' && sectionIntros[category] || '').trim();
    if (intro) html.push(`<p class="section-intro">${intro}</p>`);

    const tiles = ofType('').map(({ item, index }) => cardHTML(item, { category, index, variant: 'tile' })).join('');

    if (category === 'brag') {
        if (tiles) {
            html.push(`
            <section class="section-recognition" aria-labelledby="sectionRecognitionHeading">
                <h2 class="section-block-heading" id="sectionRecognitionHeading">Recognition</h2>
                <div class="tile-list">${tiles}</div>
            </section>`);
        }
        const quotes = ofType('testimonial');
        if (quotes.length) {
            html.push(`
            <section class="section-quotes" aria-labelledby="sectionQuotesHeading">
                <h2 class="section-block-heading" id="sectionQuotesHeading">What people say</h2>
                <div class="quote-grid quote-grid--${Math.min(quotes.length, 2)}">${quotes.map(({ item, index }) =>
                    cardHTML(item, { category, index, variant: 'quote' })).join('')}</div>
            </section>`);
        }
        return html.join('');
    }

    const photos = ofType('photo');
    if (photos.length) {
        html.push(`<div class="photo-polaroids">${photos.map(({ item, index }) =>
            cardHTML(item, { category, index, variant: 'photo' })).join('')}</div>`);
    }
    if (tiles) html.push(`<div class="tile-list">${tiles}</div>`);
    return html.join('');
}

// How many items a section shows (drafts don't count)
function visibleCount(category) {
    return (contentData[category] || []).filter(isVisibleItem).length;
}
