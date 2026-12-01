// Shared Card component - every card on the site is built here, so section
// pages and the home-page overview always look the same.
//
//   cardHTML(item, { category, index, variant, showBadge })
//     variant 'text'    - title, "DATE · SOURCE", 2-line description (articles, brag…)
//     variant 'project' - thumbnail, title, "COMPANY · YEARS", one-line outcome
//                         (compact: true - smaller, thumbnail only if one exists)
//     variant 'media'   - small thumbnail + title, links to its section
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

// A section's list: featured items first, otherwise in data.js order.
// Each item keeps its original index, so links (#section/slug) never change.
function sectionCardsHTML(category, items) {
    const ordered = items
        .map((item, index) => ({ item, index }))
        .sort((a, b) => (b.item.featured ? 1 : 0) - (a.item.featured ? 1 : 0));
    const variant = variantFor(category);
    const cards = ordered.map(({ item, index }) => cardHTML(item, { category, index, variant })).join('');
    return variant === 'project' ? `<div class="card-grid">${cards}</div>` : cards;
}
