// Shared Card component - every card on the site is built here, so section
// pages and the home-page overview always look the same.
//
//   cardHTML(item, { category, index, variant, showBadge })
//     variant 'text'    - title, "DATE · SOURCE", 2-line description (articles, brag…)
//     variant 'project' - thumbnail (only if one exists), title, "COMPANY · YEARS", outcome
//                         (compact: true - smaller, for the home page)
//     variant 'media'   - small thumbnail + title, links to its section
//     variant 'quote'   - testimonial: quote, name (links to LinkedIn if given), role
//     variant 'photo'   - borderless 4:5 photo + optional one-line description
//                         (label: "📸 I paint" -> on the home page the card links to
//                         its section, captioned "📸 I paint · see all →")
//     variant 'recognition' - bold source, title, year, ↗ if it has a url
//
// Any field left out of data.js is just skipped.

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

function cardHTML(item, { category, index, variant = 'text', showBadge = true, compact = false, label = '' } = {}) {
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
        const img = `<img src="${item.image}" alt="${(item.alt || item.description || '').replace(/"/g, '&quot;')}" loading="lazy"${item.focus ? ` style="object-position: ${item.focus}"` : ''}>`;
        const description = item.description ? `<span class="photo-description">${item.description}</span>` : '';
        // Home page: the card links to its section; on the section page it opens the lightbox
        return label
            ? `
            <a class="photo-card" href="#${category}">
                ${img}
                <span class="photo-caption">${label} · <span class="photo-see-all">see all →</span></span>
                ${description}
            </a>`
            : `
            <button type="button" class="photo-card photo-open" data-caption="${(item.description || '').replace(/"/g, '&quot;')}"
                    aria-label="Open photo${item.alt || item.description ? ': ' + (item.alt || item.description).replace(/"/g, '&quot;') : ''}">
                ${img}
                ${item.description ? `<span class="photo-caption">${item.description}</span>` : ''}
            </button>`;
    }

    if (variant === 'recognition') {
        const year = (String(item.date || '').match(/\b(19|20)\d{2}\b/) || [''])[0];
        const external = isExternalItem(item);
        const body = `
                ${item.source ? `<span class="recognition-source">${item.source}</span>` : ''}
                <span class="recognition-title">${item.title || ''}</span>
                ${year || external ? `<span class="recognition-year">${year}${external ? `${year ? ' ' : ''}↗` : ''}</span>` : ''}`;
        // Links only when there's somewhere to go: a url, or a page on this site
        return external || item.file || item.content
            ? `<a class="recognition-card" href="${itemHref(item, index, category)}"${linkAttrs(item)}>${body}</a>`
            : `<div class="recognition-card">${body}</div>`;
    }

    if (variant === 'media') {
        return `
            <a class="media-card" href="#${category}">
                ${thumbHTML(item, 'media-card-thumb')}
                <span class="media-card-title">${item.title || ''}</span>
            </a>
        `;
    }

    if (variant === 'project') {
        const meta = [item.company, item.years].filter(Boolean).join(' · ');
        // Thumbnail only when there is one; otherwise a text-only tile
        const thumb = item.thumbnail ? `<img class="project-card-thumb" src="${item.thumbnail}" alt="" loading="lazy">` : '';
        return `
            <a class="content-item project-card${compact ? ' project-card--compact' : ''}" href="${itemHref(item, index, category)}"${linkAttrs(item)}>
                ${thumb}
                <span class="project-card-body">
                    ${cardLabelsHTML(item, showBadge)}
                    <span class="item-title">${item.title || ''}</span>
                    ${meta ? `<span class="item-meta-line">${meta}${external ? ' ↗' : ''}</span>` : ''}
                    ${item.outcome ? `<span class="item-description">${item.outcome}</span>` : ''}
                </span>
            </a>
        `;
    }

    // 'text'
    const source = shortSource(item);
    const meta = [item.date, source && `${source}${external ? ' ↗' : ''}`].filter(Boolean).join(' · ');
    return `
        <a class="content-item" href="${itemHref(item, index, category)}"${linkAttrs(item)}>
            ${cardLabelsHTML(item, showBadge)}
            <span class="item-title">${item.title || ''}</span>
            ${meta ? `<span class="item-meta-line">${meta}</span>` : ''}
            ${item.description ? `<span class="item-description">${item.description}</span>` : ''}
        </a>
    `;
}

// Thumbnail, or a quiet placeholder until the image is added (TODO in data.js)
function thumbHTML(item, className) {
    return item.thumbnail
        ? `<img class="${className}" src="${item.thumbnail}" alt="" loading="lazy">`
        : `<span class="${className} thumb-placeholder" aria-hidden="true">${(item.title || '?').trim().charAt(0)}</span>`;
}

// Projects (I build stuff) use the project card, brag the recognition tile,
// everything else the text card
function variantFor(category) {
    if (category === 'build') return 'project';
    if (category === 'brag') return 'recognition';
    return 'text';
}

// Featured first, otherwise in data.js order. Each item keeps its original
// index, so links (#section/slug) never change.
function featuredFirst(entries) {
    return [...entries].sort((a, b) => (b.item.featured ? 1 : 0) - (a.item.featured ? 1 : 0));
}

// A section's page: testimonials (quote cards) and photos (photo grid) get
// their own blocks; everything else is the normal card list.
function sectionCardsHTML(category, items) {
    const entries = items.map((item, index) => ({ item, index }));
    const ofType = type => featuredFirst(entries.filter(({ item }) => (item.type || '') === type));
    const html = [];

    const quotes = ofType('testimonial');
    const quotesHTML = quotes.length ? `
            <section class="section-quotes" aria-labelledby="sectionQuotesHeading">
                <h2 class="section-block-heading" id="sectionQuotesHeading">What people say</h2>
                <div class="quote-grid quote-grid--${Math.min(quotes.length, 2)}">${quotes.map(({ item, index }) =>
                    cardHTML(item, { category, index, variant: 'quote' })).join('')}</div>
            </section>` : '';

    const photos = ofType('photo');
    const photosHTML = photos.length ? `<div class="photo-grid photo-polaroids">${photos.map(({ item, index }) =>
            cardHTML(item, { category, index, variant: 'photo' })).join('')}</div>` : '';

    const rest = ofType('');
    let restHTML = '';
    if (rest.length) {
        const variant = variantFor(category);
        const cards = rest.map(({ item, index }) => cardHTML(item, { category, index, variant })).join('');
        restHTML = variant === 'project' ? `<div class="card-grid">${cards}</div>`
            : variant === 'recognition' ? `
            <section class="section-recognition" aria-labelledby="sectionRecognitionHeading">
                <h2 class="section-block-heading" id="sectionRecognitionHeading">Recognition</h2>
                <div class="recognition-grid">${cards}</div>
            </section>`
            : cards;
    }
    // I brag: Recognition, then What people say (same order as the home page)
    html.push(...(category === 'brag' ? [restHTML, quotesHTML, photosHTML] : [quotesHTML, photosHTML, restHTML]));
    return html.join('');
}
