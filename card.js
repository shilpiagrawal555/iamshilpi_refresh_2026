// Shared Card component - every card on the site is built here, so section
// pages and the home-page overview always look the same.
//
//   cardHTML(item, { category, index, variant, showBadge })
//     variant 'text'    - title, "DATE · SOURCE", 2-line description (articles, brag…)
//     variant 'project' - thumbnail, title, "COMPANY · YEARS", one-line outcome
//                         (compact: true - smaller, thumbnail only if one exists)
//     variant 'media'   - small thumbnail + title, links to its section
//     variant 'quote'   - testimonial: quote, name (links to LinkedIn if given), role
//     variant 'photo'   - borderless 4:5 photo + tiny caption, links to its section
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

function cardHTML(item, { category, index, variant = 'text', showBadge = true, compact = false } = {}) {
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
        return `
            <a class="photo-card" href="#${category}">
                <img src="${item.image}" alt="${(item.caption || '').replace(/"/g, '&quot;')}" loading="lazy"${item.focus ? ` style="object-position: ${item.focus}"` : ''}>
                ${item.caption ? `<span class="photo-caption">${item.caption}</span>` : ''}
            </a>
        `;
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
        const thumb = compact
            ? (item.thumbnail ? `<img class="project-card-thumb" src="${item.thumbnail}" alt="" loading="lazy">` : '')
            : thumbHTML(item, 'project-card-thumb');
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

// Projects (I build stuff) use the project card; everything else the text card
function variantFor(category) {
    return category === 'build' ? 'project' : 'text';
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
    if (quotes.length) {
        html.push(`
            <section class="section-quotes" aria-labelledby="sectionQuotesHeading">
                <h2 class="section-block-heading" id="sectionQuotesHeading">What people say</h2>
                <div class="quote-grid">${quotes.map(({ item, index }) =>
                    cardHTML(item, { category, index, variant: 'quote' })).join('')}</div>
            </section>
        `);
    }

    const photos = ofType('photo');
    if (photos.length) {
        html.push(`<div class="photo-grid">${photos.map(({ item, index }) =>
            cardHTML(item, { category, index, variant: 'photo' })).join('')}</div>`);
    }

    const rest = ofType('');
    if (rest.length) {
        const variant = variantFor(category);
        const cards = rest.map(({ item, index }) => cardHTML(item, { category, index, variant })).join('');
        html.push(variant === 'project' ? `<div class="card-grid">${cards}</div>` : cards);
    }
    return html.join('');
}
