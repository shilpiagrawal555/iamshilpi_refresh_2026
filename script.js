// Get all sidebar buttons
const sidebarButtons = document.querySelectorAll('.sidebar-btn');
const contentArea = document.getElementById('contentArea');
const mainContent = document.querySelector('.main-content');

// Category display names and images.
// `focus` = which part of the photo stays in view when it's cropped to the
// wide section banner (sidebar on desktop/tablet, top banner on phones).
// CSS object-position: "horizontal% vertical%" - "50% 0%" keeps the top,
// "50% 100%" the bottom, "20% 50%" the left side, etc.
const categoryData = {
    write: {
        name: "I write",
        image: "images/write.jpg",
        focus: "60% 50%"
    },
    build: {
        name: "I build stuff",
        image: "images/build.jpg",
        focus: "72% 50%"   // you're on the right of the wide shot
    },
    paint: {
        name: "I paint",
        image: "images/paint.jpg",   // TODO: same photo as the "paint" photo item in data.js - pick a different section photo
        focus: "50% 20%"   // your face + the top of the painting
    },
    travel: {
        name: "I travel",
        image: "images/travel.jpg",   // TODO: same photo as the "travel" photo item in data.js - pick a different section photo
        focus: "50% 65%"
    },
    comedy: {
        name: "I do standup comedy",
        image: "images/comedy.jpg",   // TODO: same photo as the "comedy" photo item in data.js - pick a different section photo
        focus: "15% 50%"   // you're on stage at the far left
    },
    dance: {
        name: "I dance",
        image: "images/dance.jpg",   // TODO: same photo as the "dance" photo item in data.js - pick a different section photo
        focus: "50% 0%"    // keep your head in
    },
    readwatch: {
        name: "I read/watch",
        image: "images/readwatch.jpg",
        focus: "50% 8%"    // keep the "Shilpi" handwriting at the top in view
    },
    brag: {
        name: "I brag",
        image: "images/brag.jpg",
        focus: "50% 20%"
    }
};

// Default profile image
const defaultImage = "profile.jpg";
const profileImageFront = "profile.jpg"; // Face looking front (same photo as default)

// 8 directions, going clockwise from "cursor to the right of the photo".
// Index = Math.round(angle / 45deg), angle measured from the photo's centre
// (0deg = right, 90deg = below, since screen y grows downwards).
const faceDirections = [
    { src: "profile-right.jpg",      alt: "Looking right" },
    { src: "profile-down-right.jpg", alt: "Looking down and right" },
    { src: "profile-down.jpg",       alt: "Looking down" },
    { src: "profile-down-left.jpg",  alt: "Looking down and left" },
    { src: "profile-left.jpg",       alt: "Looking left" },
    { src: "profile-up-left.jpg",    alt: "Looking up and left" },
    { src: "profile-up.jpg",         alt: "Looking up" },
    { src: "profile-up-right.jpg",   alt: "Looking up and right" }
];

let currentCategory = null;

// Touch devices (phones, most tablets) have no cursor to follow, so they get
// tap-the-photo + idle glances instead of mouse tracking.
// Add ?touch=1 to the URL to force touch mode on a laptop for testing.
const touchMode = window.matchMedia('(hover: none)').matches ||
    new URLSearchParams(location.search).has('touch');
document.documentElement.classList.toggle('touch-mode', touchMode);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Emoji in front of each button label (home page and section pages)
const buttonEmoji = {
    write: '✍️', build: '🛠️', paint: '🎨', travel: '✈️',
    comedy: '🎤', dance: '💃', readwatch: '📚', brag: '🏆'
};
sidebarButtons.forEach(btn => {
    const emoji = buttonEmoji[btn.dataset.category];
    if (!emoji) return;
    const icon = document.createElement('span');
    icon.className = 'btn-emoji';
    icon.textContent = emoji;
    icon.setAttribute('aria-hidden', 'true');
    btn.prepend(icon);
});

// Preload the cursor-tracking face images so the first switch doesn't flicker
const preloadedFaces = [profileImageFront, ...faceDirections.map(f => f.src)].map(src => {
    const img = new Image();
    img.src = src;
    img.decode?.().catch(() => {});
    return img; // kept referenced so the browser keeps them decoded/cached
});

// Helper function to get category name
function getCategoryName(category) {
    return categoryData[category]?.name || category;
}

// Function to show profile picture (default state)
function showProfile() {
    currentCategory = null;
    // Remove active class from all buttons
    sidebarButtons.forEach(btn => btn.classList.remove('active'));
    
    // Move image back to content area
    const leftSidebar = document.querySelector('.sidebar-left');
    const stickyHeader = leftSidebar.querySelector('.sidebar-sticky-header');
    if (stickyHeader) {
        stickyHeader.remove();
    }
    
    contentArea.innerHTML = `
        <div class="profile-image-container">
            <img src="${defaultImage}" alt="Shilpi Agrawal" class="profile-image" id="profileImage" onerror="this.style.display='none'">
            <img src="${defaultImage}" alt="" aria-hidden="true" class="profile-image face-fade" id="faceFade">
            ${touchMode && faceHintStep() < FACE_HINTS.length ? `<span class="face-hint ${faceHintPos()}" aria-hidden="true">${FACE_HINTS[faceHintStep()]}</span>` : ''}
        </div>
    `;
    currentFace = defaultImage;
    contentArea.classList.remove('has-content', 'section-list');
    mainContent.classList.remove('content-view');
    updateSidebarFade();
    
    if (touchMode) {
        // Phones/tablets: tap the photo, plus the occasional idle glance
        scheduleIdleGlance();
    } else if (!isMobileDevice()) {
        // Desktop: face follows the cursor
        setupProfileImageInteraction();
    }
}

// Global mouse move handler for interactive profile image
let profileImageMouseHandler = null;
let profileImageMouseLeaveHandler = null;

// Face currently shown on the home page, and the pending crossfade timer
let currentFace = defaultImage;
let faceFadeTimer = null;
let faceToken = 0; // bumps on every face change so stale fades are ignored
const FACE_FADE_MS = 150; // keep in sync with .face-fade transition in styles.css

// Switch the home-page face with a quick crossfade: the new image fades in on
// a layer above (#faceFade), then the base image swaps underneath it and the
// layer hides again - so the change never "pops", even if the AI-made images
// differ slightly.
function setFace(src, alt) {
    if (src === currentFace) return;
    currentFace = src;

    const base = document.getElementById('profileImage');
    const fade = document.getElementById('faceFade');
    if (!base) return;
    if (!fade) {
        base.src = src;
        base.alt = alt;
        return;
    }

    // Only swap an image once it's fully decoded. Otherwise the browser can
    // paint the old (straight-ahead) photo for a frame while the new one
    // decodes - that's the "flash". A newer call cancels an older one.
    clearTimeout(faceFadeTimer);
    const token = ++faceToken;
    const ready = img => (img.decode ? img.decode() : Promise.resolve()).catch(() => {});
    // decode off-screen first, so the visible layers never show a half-loaded image
    const loader = new Image();
    loader.src = src;
    ready(loader).then(() => {
        if (token !== faceToken) return;
        fade.src = src;
        return ready(fade);
    }).then(() => {
        if (token !== faceToken) return;
        fade.classList.add('show');
        faceFadeTimer = setTimeout(() => {
            base.src = src;
            base.alt = alt;
            ready(base).then(() => {
                if (token !== faceToken) return;
                fade.classList.remove('show');
            });
        }, FACE_FADE_MS);
    });
}

// Which face looks toward a screen point (cursor or tap), measured from the
// centre of the photo itself so the face really looks at it.
// frontRatio: how close to the centre still counts as "looking straight ahead".
function faceForPoint(x, y, rect, frontRatio = 0.35) {
    const dx = x - (rect.left + rect.width / 2);
    const dy = y - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < Math.min(rect.width, rect.height) * frontRatio) {
        return { src: profileImageFront, alt: "Looking front" };
    }
    // Snap the angle to the nearest of 8 directions (45deg slices)
    const angle = Math.atan2(dy, dx); // radians, -PI..PI
    return faceDirections[(Math.round(angle / (Math.PI / 4)) + 8) % 8];
}

// ---- Touch devices: tap the photo, idle glances, look down at the buttons ----
let touchLookTimer = null; // returns the face to its resting pose after a look
let idleTimer = null;
const SCROLL_LOOK_DOWN_PX = 80;

function onHomePage() {
    return !mainContent.classList.contains('content-view');
}

// Resting pose: straight ahead, or looking down at the buttons once you've
// scrolled down to them.
function restingFace() {
    return window.scrollY > SCROLL_LOOK_DOWN_PX
        ? faceDirections[2] // down
        : { src: profileImageFront, alt: "Looking front" };
}

function settleFace() {
    if (!onHomePage()) return; // photo has moved into a section view
    const face = restingFace();
    setFace(face.src, `Profile Picture - ${face.alt}`);
}

// Look somewhere for a moment, then go back to resting
function lookBriefly(face, ms) {
    clearTimeout(touchLookTimer);
    setFace(face.src, `Profile Picture - ${face.alt}`);
    touchLookTimer = setTimeout(() => {
        touchLookTimer = null;
        settleFace();
    }, ms);
}

// Every few seconds, glance in a random direction - shows the photo is
// "alive" and invites a tap. Skipped for people who prefer reduced motion.
function scheduleIdleGlance(delay = 3500 + Math.random() * 3000) {
    clearTimeout(idleTimer);
    if (!touchMode || prefersReducedMotion) return;
    idleTimer = setTimeout(() => {
        if (onHomePage() && !touchLookTimer && !document.hidden &&
            window.scrollY <= SCROLL_LOOK_DOWN_PX) {
            const face = faceDirections[Math.floor(Math.random() * faceDirections.length)];
            lookBriefly(face, 900);
        }
        scheduleIdleGlance();
    }, delay);
}

// "tap me" hint: a little game. Each tap the pill fades out and hops to
// the corner opposite the tap (so the next tap turns the face a new way),
// with new text. After the last message it fades away for the rest of this
// visit.
const FACE_HINTS = [
    "psst… tap me, I'll look 👀",
    'now try over here!',
    'one more 😄',
    "ok you've got it. try it on a laptop, I follow the cursor ✨"
];
const HINT_CORNERS = ['pos-tl', 'pos-tr', 'pos-bl', 'pos-br'];
let hintSwapTimer = null;

// Progress is kept in memory only: survives going into sections and back,
// but any reload / revisit starts the little game again.
let hintStep = 0;
// first hint sits at the TOP: scrolling already makes the face look down,
// so a tap at the bottom wouldn't visibly change anything
let hintPos = 'pos-top';
function faceHintStep() { return hintStep; }
function faceHintPos() { return hintPos; }

// Corner opposite the tap; a tap near the middle just picks another corner
function oppositeCorner(x, y, rect, current) {
    const dx = (x - rect.left) / rect.width - 0.5;
    const dy = (y - rect.top) / rect.height - 0.5;
    let pos;
    if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        const others = HINT_CORNERS.filter(c => c !== current);
        pos = others[Math.floor(Math.random() * others.length)];
    } else {
        pos = 'pos-' + (dy < 0 ? 'b' : 't') + (dx < 0 ? 'r' : 'l');
    }
    if (pos === current) pos = HINT_CORNERS.find(c => c !== current);
    return pos;
}

function advanceFaceHint(x, y, rect) {
    const hint = document.querySelector('.face-hint');
    const step = faceHintStep() + 1;
    if (!hint || step > FACE_HINTS.length) return;
    hintStep = step;
    clearTimeout(hintSwapTimer);
    hint.classList.add('hidden');
    if (step >= FACE_HINTS.length) return; // last message done - bye
    const last = step === FACE_HINTS.length - 1;
    // final message is the longest - give it the full width at the bottom
    const pos = last ? 'pos-bottom' : oppositeCorner(x, y, rect, faceHintPos());
    hintPos = pos;
    hintSwapTimer = setTimeout(() => {
        hint.textContent = FACE_HINTS[step];
        hint.className = `face-hint ${pos}`;
        if (last) {
            // nobody needs to tap the last one: it fades on its own
            hintSwapTimer = setTimeout(() => {
                hint.classList.add('hidden');
                hintStep = FACE_HINTS.length;
            }, 5000);
        }
    }, 450); // after the fade-out (0.4s), so it never slides across the face
}

// Tap on the photo -> look toward that spot for 1.5s. (Buttons below still
// open their sections as normal; a swipe that starts on the photo still
// scrolls the page - only a tap fires "click".)
contentArea.addEventListener('click', e => {
    if (!touchMode || !onHomePage()) return;
    const photo = document.getElementById('profileImage');
    if (!photo || !e.target.closest('.profile-image-container')) return;
    // smaller "front" zone than desktop, so most taps visibly turn the face
    const rect = photo.getBoundingClientRect();
    lookBriefly(faceForPoint(e.clientX, e.clientY, rect, 0.12), 1500);
    // the pill ignores pointer events, so tapping it counts as tapping the photo there
    advanceFaceHint(e.clientX, e.clientY, rect);
    scheduleIdleGlance(8000); // give them a moment before glancing on its own again
});

// Scrolled down to the buttons -> look down at them; back up -> look ahead
window.addEventListener('scroll', () => {
    if (!touchMode || !onHomePage() || touchLookTimer) return;
    settleFace();
}, { passive: true });

// Function to check if device is mobile
function isMobileDevice() {
    // Treat anything <= 768px wide as "mobile" (real phones + browser responsive mode)
    return window.innerWidth <= 768;
}

// Function to setup interactive profile image based on cursor position
function setupProfileImageInteraction() {
    // Don't setup interactive images on mobile - always use default
    if (isMobileDevice()) {
        // Remove existing handlers if any (e.g. window resized from desktop to mobile)
        if (profileImageMouseHandler) {
            document.removeEventListener('mousemove', profileImageMouseHandler);
            profileImageMouseHandler = null;
        }
        if (profileImageMouseLeaveHandler) {
            document.documentElement.removeEventListener('mouseleave', profileImageMouseLeaveHandler);
            profileImageMouseLeaveHandler = null;
        }
        if (window._profileImageBlurHandler) {
            window.removeEventListener('blur', window._profileImageBlurHandler);
            window._profileImageBlurHandler = null;
        }
        // Ensure default image is shown
        const profileImage = document.getElementById('profileImage');
        if (profileImage) {
            profileImage.src = defaultImage;
            profileImage.alt = "Profile Picture";
        }
        return;
    }
    
    // Remove existing handlers if any
    if (profileImageMouseHandler) {
        document.removeEventListener('mousemove', profileImageMouseHandler);
    }
    if (profileImageMouseLeaveHandler) {
        document.documentElement.removeEventListener('mouseleave', profileImageMouseLeaveHandler);
    }
    if (window._profileImageBlurHandler) {
        window.removeEventListener('blur', window._profileImageBlurHandler);
        window._profileImageBlurHandler = null;
    }
    
    profileImageMouseHandler = function(e) {
        // On mobile, always show default image and do nothing
        if (isMobileDevice()) {
            const mobileImg = document.getElementById('profileImage');
            if (mobileImg && !mobileImg.src.includes(defaultImage)) {
                mobileImg.src = defaultImage;
                mobileImg.alt = "Profile Picture";
            }
            return;
        }

        // Only work on home page (when not in content view)
        if (mainContent.classList.contains('content-view')) {
            return;
        }
        
        const profileImage = document.getElementById('profileImage');
        if (!profileImage) return;

        const face = faceForPoint(e.clientX, e.clientY, profileImage.getBoundingClientRect());
        setFace(face.src, `Profile Picture - ${face.alt}`);
    };
    
    // Handler to reset to default image when mouse leaves the document/viewport
    profileImageMouseLeaveHandler = function(e) {
        // Only reset on desktop and home page
        if (isMobileDevice()) {
            return;
        }
        
        // Only work on home page (when not in content view)
        if (mainContent.classList.contains('content-view')) {
            return;
        }
        
        // Reset to default image when mouse leaves the document
        setFace(defaultImage, "Profile Picture");
    };
    
    // Handler for when window loses focus (user switches tabs, clicks outside, etc.)
    const windowBlurHandler = function() {
        if (isMobileDevice()) {
            return;
        }
        if (mainContent.classList.contains('content-view')) {
            return;
        }
        setFace(defaultImage, "Profile Picture");
    };
    
    document.addEventListener('mousemove', profileImageMouseHandler);
    // Use mouseleave on document.documentElement to detect when mouse leaves the entire page
    document.documentElement.addEventListener('mouseleave', profileImageMouseLeaveHandler);
    // Also listen for window blur to catch tab switches
    window.addEventListener('blur', windowBlurHandler);
    
    // Store blur handler reference for cleanup (attach to window object for access)
    window._profileImageBlurHandler = windowBlurHandler;
}

// Left column in section view: its scrollbar is hidden, so fade the top /
// bottom edge only while there's more to scroll to in that direction.
const leftSidebarEl = document.querySelector('.sidebar-left');
function updateSidebarFade() {
    const el = leftSidebarEl;
    const scrollable = mainContent.classList.contains('content-view') && el.scrollHeight > el.clientHeight + 2;
    el.classList.toggle('fade-top', scrollable && el.scrollTop > 2);
    el.classList.toggle('fade-bottom', scrollable && el.scrollTop + el.clientHeight < el.scrollHeight - 2);
}
leftSidebarEl.addEventListener('scroll', updateSidebarFade, { passive: true });
window.addEventListener('resize', updateSidebarFade);

// Keep behavior correct when resizing between desktop and mobile
window.addEventListener('resize', () => {
    // Phones fire resize when the address bar shows/hides while scrolling -
    // nothing to do for touch mode (there are no mouse handlers)
    if (touchMode) return;
    if (isMobileDevice()) {
        // On mobile: remove handlers and force default image
        if (profileImageMouseHandler) {
            document.removeEventListener('mousemove', profileImageMouseHandler);
            profileImageMouseHandler = null;
        }
        if (profileImageMouseLeaveHandler) {
            document.documentElement.removeEventListener('mouseleave', profileImageMouseLeaveHandler);
            profileImageMouseLeaveHandler = null;
        }
        if (window._profileImageBlurHandler) {
            window.removeEventListener('blur', window._profileImageBlurHandler);
            window._profileImageBlurHandler = null;
        }
        setFace(defaultImage, "Profile Picture");
    } else {
        // On desktop: if we're on the home view, ensure interaction is active
        if (!mainContent.classList.contains('content-view')) {
            setupProfileImageInteraction();
        }
    }
});

// Make showProfile globally accessible for onclick
window.showProfile = showProfile;

// Empty section: "coming soon"
function emptySectionHTML(category) {
    return `
        <div class="welcome-message">
            <p>No content available yet. Check back soon!</p>
        </div>
    `;
}

// Bottom of a section page: "Keep exploring" - I build stuff (unless you're on
// it) plus the next sections in menu order, so there's never a dead end
const MENU_ORDER = ['build', 'brag', 'write', 'paint', 'travel', 'comedy', 'dance', 'readwatch'];
function keepExploringHTML(category) {
    const next = [];
    if (category !== 'build') next.push('build');
    const i = MENU_ORDER.indexOf(category);
    for (let k = 1; next.length < 3 && k < MENU_ORDER.length; k++) {
        const c = MENU_ORDER[(i + k) % MENU_ORDER.length];
        if (c !== category && !next.includes(c)) next.push(c);
    }
    return `
        <section class="keep-exploring" aria-labelledby="keepExploringTitle">
            <h2 class="keep-exploring-title" id="keepExploringTitle">Keep exploring</h2>
            <div class="keep-exploring-list">${next.map(c => {
                const info = categoryData[c] || {};
                return `
                <a class="keep-tile" href="#${c}">
                    <span class="keep-pic"><img src="${info.image || defaultImage}" alt="" loading="lazy" style="object-position: ${info.focus || '50% 50%'}"></span>
                    <span class="keep-label"><span aria-hidden="true">${buttonEmoji[c] || ''}</span> ${getCategoryName(c)} <span class="keep-arrow" aria-hidden="true">→</span></span>
                </a>`;
            }).join('')}</div>
        </section>`;
}

// Function to render content for a category
// afterRender (optional) runs once the list is in place - used by the router
// to open an article straight from a shared link.
function renderContent(category, afterRender) {
    const items = contentData[category] || [];
    const categoryInfo = categoryData[category] || { name: category, image: defaultImage };
    const categoryName = categoryInfo.name;
    // Section title gets the same emoji as its button
    const categoryTitle = `${buttonEmoji[category] ? buttonEmoji[category] + ' ' : ''}${categoryName}`;
    const categoryImage = categoryInfo.image || defaultImage;
    const categoryFocus = categoryInfo.focus || '50% 50%';

    const isMobile = isMobileDevice();

    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    // 📱 Mobile layout: image + title + content, no sidebars
    if (isMobile) {
        if (visibleCount(category) === 0) {
            contentArea.innerHTML = `
                    <div class="mobile-section-hero">
                        <img src="${categoryImage}" alt="${categoryName}" class="mobile-section-image" style="object-position: ${categoryFocus}" onerror="this.src='${defaultImage}'; this.alt='Profile Picture';">
                    </div>
                    <div class="mobile-section-title"><a class="section-back smart-back" href="#" data-fallback="" aria-label="${escapeAttr(backLabel(''))}">←</a><span>${categoryTitle}</span></div>
                ${emptySectionHTML(category)}
            `;
        } else {
            let contentHTML = `
                    <div class="mobile-section-hero">
                        <img src="${categoryImage}" alt="${categoryName}" class="mobile-section-image" style="object-position: ${categoryFocus}" onerror="this.src='${defaultImage}'; this.alt='Profile Picture';">
                    </div>
                    <div class="mobile-section-title"><a class="section-back smart-back" href="#" data-fallback="" aria-label="${escapeAttr(backLabel(''))}">←</a><span>${categoryTitle}</span></div>
                <div class="content-items">
            `;

            contentHTML += sectionCardsHTML(category, items);

            contentHTML += `</div>`;
            contentArea.innerHTML = contentHTML;
        }
        contentArea.insertAdjacentHTML('beforeend', keepExploringHTML(category));

        // Expand layout for content viewing; section-list = tiles on the grey page
        contentArea.classList.add('has-content', 'section-list');
        hydrateThumbnails(contentArea);
        mainContent.classList.add('content-view');
        // Scroll entire page to top after layout has updated
        requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        if (afterRender) afterRender();
        return;
    }

    // 💻 Desktop layout: image + header in left sidebar, content in center
    // Move profile picture + category name into a single floating (sticky)
    // block at the top of the sidebar, so they stay in view while the button
    // list below is tall enough to need page scrolling.
    const leftSidebar = document.querySelector('.sidebar-left');
    let stickyHeader = leftSidebar.querySelector('.sidebar-sticky-header');
    if (!stickyHeader) {
        stickyHeader = document.createElement('div');
        stickyHeader.className = 'sidebar-sticky-header';
        leftSidebar.insertBefore(stickyHeader, leftSidebar.firstChild);
    }

    const existingImgContainer = contentArea.querySelector('.profile-image-container')
        || stickyHeader.querySelector('.profile-image-container');

    // Move image from content area to sidebar, or create new one with category-specific image
    if (existingImgContainer) {
        // The home-page crossfade layer isn't needed in the sidebar
        clearTimeout(faceFadeTimer);
        faceToken++; // cancel any face swap still waiting to finish
        existingImgContainer.querySelector('.face-fade')?.remove();
        // Update the image source to the category-specific image
        const img = existingImgContainer.querySelector('img');
        if (img) {
            img.src = categoryImage;
            img.style.objectPosition = categoryFocus;
            img.alt = categoryName;
        }
        stickyHeader.insertBefore(existingImgContainer, stickyHeader.firstChild);
    } else {
        const imgContainer = document.createElement('div');
        imgContainer.className = 'profile-image-container';
        imgContainer.innerHTML = `<img src="${categoryImage}" alt="${categoryName}" class="profile-image sidebar-profile-image" style="object-position: ${categoryFocus}" onerror="this.src='${defaultImage}'; this.alt='Profile Picture';">`;
        stickyHeader.insertBefore(imgContainer, stickyHeader.firstChild);
    }

    // (No section title under the picture: the highlighted button in the
    // list below already says which section this is.)
    
    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    // Swaps the item list into the panel and expands the layout. If the panel
    // is currently scrolled (mid-article), the caller smooth-scrolls it to top
    // first and delays this so that scroll is actually visible before the old
    // content is replaced, instead of instantly snapping.
    const finishRender = () => {
        if (visibleCount(category) === 0) {
            contentArea.innerHTML = emptySectionHTML(category);
        } else {
            let contentHTML = `
                <div class="content-items">
            `;

            contentHTML += sectionCardsHTML(category, items);

            contentHTML += `</div>`;
            contentArea.innerHTML = contentHTML;
        }
        contentArea.insertAdjacentHTML('beforeend', keepExploringHTML(category));

        // Expand layout for content viewing; section-list = tiles on the grey page
        contentArea.classList.add('has-content', 'section-list');
        hydrateThumbnails(contentArea);
        mainContent.classList.add('content-view');

        // Scroll entire page to top after layout has updated (so it sticks)
        requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            updateSidebarFade();
        });
        if (afterRender) afterRender();
    };

    finishRender();
}

// Function to show individual item content
async function showItemContent(item, category) {
    let bodyHTML = "";
    // If the visitor navigates away while an article file is still loading,
    // don't swap the (now stale) article in afterwards.
    const viewAtStart = location.hash;

    // 1) Prefer inline content field if present
    if (item.content) {
        bodyHTML = `
            <div class="item-full-content">${item.content}</div>
        `;
    } 
    // 2) If a local file path is provided, load it and inject
    else if (item.file) {
        try {
            const response = await fetch(item.file);
            if (!response.ok) throw new Error(`${response.status} for ${item.file}`);
            let fileHTML = await response.text();
            // Strip first <h1>...</h1> so we don't show duplicate title (title is in sticky header)
            fileHTML = fileHTML.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '').trim();
            bodyHTML = `
                <div class="item-full-content">
                    ${fileHTML}
                </div>
            `;
        } catch (error) {
            console.error("Error loading content file:", error);
            bodyHTML = `
                <div class="item-full-description">
                    <p>Sorry, this content could not be loaded.</p>
                    <p>${item.description || ""}</p>
                </div>
            `;
        }
        if (location.hash !== viewAtStart) return;
    } 
    // 3) Otherwise, fall back to external URL + description if available
    else if (item.url && item.url !== "#") {
        bodyHTML = `
            <div class="item-full-description">${item.description || ''}</div>
            <div class="item-link">
                <a href="${item.url}" target="_blank" rel="noopener" class="external-link">Read full article →</a>
            </div>
        `;
    } 
    // 4) Final fallback to description only
    else {
        bodyHTML = `
            <div class="item-full-description">${item.description || ''}</div>
        `;
    }

    // Items without an article file/body (projects, photos…): show all their
    // images at full size above the text
    if (!item.file && !item.content) {
        const images = itemImages(item).length ? itemImages(item) : (item.thumbnail ? [item.thumbnail] : []);
        const alt = (item.title || item.alt || '').replace(/"/g, '&quot;');
        bodyHTML = images.map(src => `<figure class="item-full-image"><img src="${src}" alt="${alt}"></figure>`).join('') + bodyHTML;
    }

    // "Discuss this on LinkedIn / X" - optional `discuss` links in data.js
    const discussLinks = [
        ['LinkedIn', item.discuss?.linkedin],
        ['X', item.discuss?.x]
    ].filter(([, url]) => url)
     .map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`);
    if (discussLinks.length) {
        bodyHTML += `
            <div class="item-discuss">💬 Discuss this on ${discussLinks.join(' or ')} →</div>
        `;
    }

    // Detail page: "← where you came from" above the tile, plus - when that
    // isn't this section's list - a link to see everything in the section
    const sectionName = getCategoryName(category);
    const cameFromList = !(trail.length > 1) || trail[trail.length - 2] === category;
    const allLink = cameFromList ? '' : `<a class="article-nav-all" href="#${category}" aria-label="All ${sectionName}"><span class="all-long">All ${sectionName} →</span><span class="all-short" aria-hidden="true">All ${buttonEmoji[category] || ''} →</span></a>`;
    const contentHTML = `
        <div class="content-viewer">
            <div class="article-nav">
                <a class="back-link smart-back" href="#${category}" data-fallback="${category}">← ${backLabel(category, 'All ' + sectionName)}</a>
                ${allLink}
            </div>
            <article class="article-tile">
                <div class="article-pin">
                    <div class="article-pin-bar">
                        <a class="article-pin-back smart-back" href="#${category}" data-fallback="${category}">← ${backLabel(category)}</a>
                        <button type="button" class="article-pin-title" title="Back to top">${item.title || item.alt || item.name || ''}</button>
                        ${allLink}
                    </div>
                </div>
                <div class="item-content-header">
                    <h1 class="item-full-title">${item.title || item.alt || item.name || ''}</h1>
                    <div class="item-meta">
                        ${item.date ? `<span class="item-full-date">${item.date}</span>` : ''}
                        ${item.source || item.place ? `<span class="item-full-source">${item.source || item.place}</span>` : ''}
                    </div>
                </div>
                <div class="item-content">
                    ${bodyHTML}
                </div>
            </article>
            ${moreFromHTML(item, category)}
        </div>
    `;
    
    const swapIn = () => {
        contentArea.innerHTML = contentHTML;
        hydrateThumbnails(contentArea);
        contentArea.classList.add('section-list'); // same grey frame; the article itself is a white tile
        setUpArticlePin();
    };

    swapIn();
    window.scrollTo(0, 0); // an article always opens at its top
}

// End of a project/article: "More in I build stuff" - a few others from the
// same section, and a link to see them all
function moreFromHTML(item, category) {
    if (!['build', 'write'].includes(category)) return '';
    const items = contentData[category] || [];
    const others = items.map((it, index) => ({ it, index }))
        .filter(({ it }) => it !== item && isVisibleItem(it))
        .sort((a, b) => (b.it.featured ? 1 : 0) - (a.it.featured ? 1 : 0))
        .slice(0, 3);
    if (!others.length) return '';
    return `
        <section class="more-from">
            <div class="more-from-head">
                <h2 class="more-from-title">More in ${getCategoryName(category)}</h2>
                <a class="more-from-all" href="#${category}">See all →</a>
            </div>
            <div class="more-from-list">${others.map(({ it, index }) =>
                cardHTML(it, { category, index, variant: 'tile', showBadge: false, compact: true })).join('')}</div>
        </section>`;
}

// Pinned article title: once the big title has scrolled up out of the panel,
// a slim bar with "←" and the title fades in at the top (desktop and phones).
// Tapping the title scrolls back to the top.
// (Looks the bar and title up on every scroll, because the article can be
// re-rendered - e.g. on phones - after this runs.)
let articlePinCleanup = null;
function setUpArticlePin() {
    if (articlePinCleanup) return; // one listener on the panel serves every article
    let queued = false;
    const update = () => {
        queued = false;
        const pin = contentArea.querySelector('.article-pin');
        const title = contentArea.querySelector('.item-full-title');
        if (!pin || !title) return;
        // Show once the big title's bottom has gone up under the bar
        const bar = pin.firstElementChild.offsetHeight || 44;
        const gone = title.getBoundingClientRect().bottom < document.querySelector('.header').getBoundingClientRect().bottom + bar;
        pin.classList.toggle('is-visible', gone);
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    const onClick = (e) => {
        if (e.target.closest('.article-pin-title')) window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    contentArea.addEventListener('click', onClick);
    window.addEventListener('resize', onScroll);
    articlePinCleanup = () => {
        window.removeEventListener('scroll', onScroll);
        contentArea.removeEventListener('click', onClick);
        window.removeEventListener('resize', onScroll);
    };
}

// Make renderContent globally accessible for back button
window.renderContent = renderContent;

// ---- Routing: every view has its own URL hash ----
//   (empty)                  -> home
//   #write                   -> section list
//   #write/confirmation-bias -> one article
// so the browser Back/Forward buttons work and links can be shared.

// toTop: the header's house icon always opens home at the top; every other
// way back home (Back, the "←" on a section) returns to where you were.
let homeToTop = false;
function goTo(path, toTop = false) {
    homeToTop = toTop;
    if (path) {
        location.hash = path; // fires hashchange -> route()
    } else {
        // Clear the hash entirely (location.hash = '' would leave a bare '#')
        history.pushState(null, '', location.pathname + location.search);
        route();
    }
}
window.goTo = goTo;

const SITE_TITLE = document.title;

// Where you were in each section list, so coming back from an article
// lands on the same spot instead of the top (or a random middle).
const listScroll = {};
let homeScroll = 0;

// Scroll to y now, and again a few times while pictures load and the page
// grows tall enough to reach it (stops as soon as the visitor scrolls).
function scrollToSoon(y) {
    window.scrollTo(0, y);
    if (!y) return;
    const view = location.hash;
    [100, 300, 700, 1200].forEach(t => setTimeout(() => {
        if (location.hash === view && Math.abs(window.scrollY - y) > 2 && window.scrollY < y) window.scrollTo(0, y);
    }, t));
}
let lastView = '';

// A refresh (or opening the site again) starts at the top. Browsers would
// otherwise put you back where you were, which on phones lands mid-page
// with no context. Back/Forward inside the site keep their own positions.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

// The pages visited on this site, newest last, so "←" can go back to
// wherever you actually came from (e.g. I brag -> an I write article ->
// "← I brag"), and lands where you were on that page.
const trail = [];
const pageScroll = {};
let wentBack = false;

function pageName(view) {
    if (!view) return 'Home';
    const [cat, slug] = view.split('/');
    if (slug) return 'Back';
    return getCategoryName(cat);
}

// Label for a "←" link: the page you came from, or (opened from a shared
// link, nothing to go back to) the given fallback
function backLabel(fallbackView, fallbackLabel) {
    if (trail.length > 1) return pageName(trail[trail.length - 2]);
    return fallbackLabel || pageName(fallbackView);
}

document.addEventListener('click', e => {
    const a = e.target.closest('a.smart-back');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (trail.length > 1) history.back();
    else goTo(a.dataset.fallback || '');
});

// Analytics (Umami): one page view per section/project, e.g. /build/sharechat.
// Never throws, never waits; if the script hasn't loaded (or is blocked) nothing happens.
let lastTracked = null;
function trackView() {
    const path = '/' + decodeURIComponent(location.hash.slice(1));
    if (path === lastTracked) return;
    try {
        if (window.umami && typeof window.umami.track === 'function') {
            window.umami.track(props => ({ ...props, url: path, title: document.title }));
            lastTracked = path;
        }
    } catch (e) { /* analytics must never break the site */ }
}
// the first view: the analytics script loads after ours, so count once it's ready
window.addEventListener('load', () => setTimeout(trackView, 0));

function route() {
    setTimeout(trackView, 0); // after the title is updated below
    const [category, slug] = decodeURIComponent(location.hash.slice(1)).split('/');
    const [lastCategory, lastSlug] = lastView.split('/');
    if (lastCategory && !lastSlug) listScroll[lastCategory] = window.scrollY;
    if (!lastCategory) homeScroll = window.scrollY;
    pageScroll[lastView] = window.scrollY;
    const view = decodeURIComponent(location.hash.slice(1));
    lastView = view;
    if (trail.length > 1 && trail[trail.length - 2] === view) {
        trail.pop();
        wentBack = true;
    } else if (trail[trail.length - 1] !== view) {
        trail.push(view);
        wentBack = false;
    }

    if (!category || !categoryData[category]) {
        document.title = SITE_TITLE;
        showProfile();
        scrollToSoon(homeToTop ? 0 : homeScroll);
        homeToTop = false;
        return;
    }

    const items = contentData[category] || [];
    // drafts can't be opened by link either
    const index = slug ? items.findIndex((item, i) => isVisibleItem(item) && getItemSlug(item, i) === slug) : -1;
    // Browser tab / history entry names the page you're on
    document.title = `${index >= 0 ? items[index].title : getCategoryName(category)} · ${SITE_TITLE}`;
    const openItem = index >= 0 ? () => showItemContent(items[index], category) : null;

    if (currentCategory !== category) {
        // comedy/dance/readwatch/brag exist as two DOM nodes (one per sidebar,
        // shown/hidden via CSS depending on view), so state is tracked by
        // category name rather than by the specific node clicked.
        sidebarButtons.forEach(btn =>
            btn.classList.toggle('active', btn.getAttribute('data-category') === category));
        currentCategory = category;
        renderContent(category, openItem);
    } else if (openItem) {
        openItem();
    } else {
        renderContent(category);
    }
    if (!openItem) {
        // back from one of this section's articles -> where you were; otherwise the top
        const y = wentBack ? (pageScroll[view] || 0) : 0;
        scrollToSoon(y);
    }
}

window.addEventListener('hashchange', route);

// Phone and desktop section layouts are built differently, so crossing the
// 768px line (e.g. rotating a phone to landscape) redraws the current view.
let wasMobileLayout = isMobileDevice();
window.addEventListener('resize', () => {
    const mobileNow = isMobileDevice();
    if (mobileNow === wasMobileLayout) return;
    wasMobileLayout = mobileNow;
    if (onHomePage()) return; // home page adapts with CSS alone
    document.querySelector('.sidebar-sticky-header')?.remove();
    currentCategory = null; // force a full re-render
    route();
});

// Add click event listeners to all sidebar buttons
sidebarButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        // Always opens that section's list. Already on that list -> back to its top.
        const onList = location.hash.slice(1) === category;
        if (onList) window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        else goTo(category);
    });
});

// Mail icon: mailto: does nothing for people with no mail app set up (e.g.
// Gmail-in-browser users), so also copy the address and confirm with a toast.
// The link's default mailto still opens a mail app where one exists.
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('visible'), 2500);
}

// Email icons (header and footer) copy the address
// (delegated, so the footer copy at the bottom of inside pages works too)
document.addEventListener('click', e => {
    const emailLink = e.target.closest('.email-copy');
    if (!emailLink) return;
    {
        const email = emailLink.getAttribute('href').replace('mailto:', '');
        const copied = () => showToast(`Email copied: ${email}`);
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email).then(copied, () => showToast(email));
        } else {
            // Older browsers / non-https: fall back to a hidden textarea
            const ta = document.createElement('textarea');
            ta.value = email;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); copied(); } catch (err) { showToast(email); }
            ta.remove();
        }
    }
});

// Keep the footer copyright year current
const copyrightYear = document.getElementById('copyrightYear');
if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();

// Clickable tiles on section pages (e.g. I brag's "More things I'm proud of"):
// the tile opens its page on the site; links inside it still work on their own.
contentArea.addEventListener('click', e => {
    const tile = e.target.closest('.proud-link[data-href]');
    if (!tile || e.target.closest('a, iframe')) return;
    goTo(tile.dataset.href.slice(1));
});
contentArea.addEventListener('keydown', e => {
    const tile = e.target.closest('.proud-link[data-href]');
    if (!tile || e.target !== tile || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    goTo(tile.dataset.href.slice(1));
});

// Photo carousels (e.g. Volunteering on I brag): ‹ › scroll one photo at a
// time; the buttons dim at either end.
function updateCarousel(row) {
    const box = row.closest('.proud-carousel');
    if (!box) return;
    box.querySelector('.carousel-prev').disabled = row.scrollLeft < 4;
    box.querySelector('.carousel-next').disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
}
contentArea.addEventListener('click', e => {
    const btn = e.target.closest('.carousel-btn');
    if (!btn) return;
    const row = btn.closest('.proud-carousel').querySelector('.proud-cards');
    const step = row.querySelector('.proud-card')?.offsetWidth + 16 || row.clientWidth;
    row.scrollBy({ left: btn.classList.contains('carousel-next') ? step : -step, behavior: 'smooth' });
});
contentArea.addEventListener('scroll', e => {
    if (e.target.classList?.contains('proud-cards--carousel')) updateCarousel(e.target);
}, true);
new MutationObserver(() => contentArea.querySelectorAll('.proud-cards--carousel').forEach(updateCarousel))
    .observe(contentArea, { childList: true });

// Sideways rows (photo strips, carousels) always start at their first picture.
// While pictures load, a snapping row can re-snap to the 2nd one - so hold it
// at the start until the visitor scrolls it themselves.
const SIDE_ROWS = '.flighty-cards, .keep-exploring-list, .feature-track, .recognition-strip, .painting-row, .proud-cards, .proud-gallery, .image-carousel-row';
function holdRowsAtStart(root = document) {
    root.querySelectorAll(SIDE_ROWS).forEach(row => {
        if (row.dataset.held) return;
        row.dataset.held = '1';
        let touched = false;
        const mark = () => { touched = true; };
        ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(ev => row.addEventListener(ev, mark, { passive: true, once: true }));
        row.closest('.proud-carousel')?.addEventListener('click', mark, { once: true });
        const reset = () => { if (!touched && row.scrollLeft) row.scrollLeft = 0; };
        row.querySelectorAll('img').forEach(img => img.complete || img.addEventListener('load', reset, { once: true }));
        [0, 300, 1000, 2500].forEach(t => setTimeout(reset, t));
    });
}
new MutationObserver(() => holdRowsAtStart()).observe(document.body, { childList: true, subtree: true });
window.addEventListener('load', () => holdRowsAtStart());
holdRowsAtStart();

// Photos and videos: no right-click "Save image/video as", no dragging them
// out, no download button or picture-in-picture on videos. A deterrent for
// casual saving only - screenshots and screen recording can't be blocked.
document.addEventListener('contextmenu', e => {
    if (e.target.closest('img, video, .photo-zoom-btn')) e.preventDefault();
});
document.addEventListener('dragstart', e => {
    if (e.target.closest('img, video')) e.preventDefault();
});
function lockVideos(root = document) {
    root.querySelectorAll('video').forEach(v => {
        v.setAttribute('controlslist', 'nodownload noplaybackrate noremoteplayback');
        v.setAttribute('disablepictureinpicture', '');
        v.disablePictureInPicture = true;
    });
}
new MutationObserver(() => lockVideos()).observe(document.body, { childList: true, subtree: true });
lockVideos();

// Sticky bars sit right under the fixed header, whose height differs by
// screen size - keep --header-h in step with it.
function syncHeaderHeight() {
    const h = document.querySelector('.header')?.offsetHeight;
    if (h) document.documentElement.style.setProperty('--header-h', h + 'px');
}
syncHeaderHeight();
window.addEventListener('resize', syncHeaderHeight);

// ---- Home overview: built only from `featured: true` items in data.js ----
// Blocks hide themselves when nothing in them is featured.
// Add ?preview=1 to the address to see the home blocks with the placeholder
// testimonials and photos switched on (doesn't change data.js).
const previewPlaceholders = new URLSearchParams(location.search).has('preview');

function featuredIn(category, type = '') {
    return (contentData[category] || [])
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => isVisibleItem(item))
        .filter(({ item }) => (item.featured || (previewPlaceholders && type)) && (item.type || '') === type);
}

// Below the fold on the home page, in this order: "Recognition" (featured brag
// items), "What people say" (featured testimonials, up to 3) and "Off the
// clock" (featured photos, up to 4). Empty blocks hide.
function renderHomeBelow() {
    const el = document.getElementById('homeBelow');
    if (!el) return;
    const blocks = [];

    const recognition = featuredIn('brag');
    if (recognition.length) {
        blocks.push(`
            <section class="home-block" aria-labelledby="homeRecognitionHeading">
                <h2 class="home-block-heading" id="homeRecognitionHeading">Recognition</h2>
                <div class="recognition-grid recognition-grid--${Math.min(recognition.length, 3)}">${recognition.map(({ item, index }) =>
                    cardHTML(item, { category: 'brag', index, variant: 'recognition' })).join('')}</div>
            </section>
        `);
    }

    const quotes = featuredIn('brag', 'testimonial').slice(0, 3);
    if (quotes.length) {
        blocks.push(`
            <section class="home-block" aria-labelledby="homeQuotesHeading">
                <h2 class="home-block-heading" id="homeQuotesHeading">What people say</h2>
                <div class="quote-grid quote-grid--${quotes.length}">${quotes.map(({ item, index }) =>
                    cardHTML(item, { category: 'brag', index, variant: 'quote' })).join('')}</div>
            </section>
        `);
    }

    // travel has its own "In the air" band below, so the 4th card is I read/watch
    // (its section photo, since it has no photo items of its own)
    const photos = ['paint', 'dance', 'comedy']
        .flatMap(category => featuredIn(category, 'photo').map(f => ({ ...f, category })))
        .slice(0, 3)
        .concat([{ item: { title: 'I read/watch', alt: 'Shilpi with her books', thumbnail: categoryData.readwatch.image, focus: categoryData.readwatch.focus }, index: 0, category: 'readwatch' }]);
    if (photos.length) {
        blocks.push(`
            <section class="home-block" aria-labelledby="homeOffClockHeading">
                <h2 class="home-block-heading" id="homeOffClockHeading">Off the clock</h2>
                <div class="photo-grid photo-strip">${photos.map(({ item, index, category }) =>
                    cardHTML(item, { category, index, variant: 'photo',
                        label: `${buttonEmoji[category] ? buttonEmoji[category] + ' ' : ''}${categoryData[category].name}` })).join('')}</div>
                <a class="air-band" href="#travel">
                    <img class="air-band-pass" src="content/travel/media/flighty-passport.jpg" alt="" loading="lazy">
                    <span class="air-band-text">
                        <span class="air-band-kicker">In the air · logged on Flighty since 2025</span>
                        <span class="air-band-stats"><b>38</b> flights · <b>16</b> countries · <b>1,11,821</b> km · <b>2.8×</b> around the Earth</span>
                    </span>
                    <span class="air-band-go"><span aria-hidden="true">✈️</span> I travel →</span>
                </a>
            </section>
        `);
    }

    el.innerHTML = blocks.join('');
    el.hidden = blocks.length === 0;
}

// Left column of the home page: up to 3 featured projects as compact cards
function renderHomeWork() {
    const list = document.getElementById('homeWorkList');
    if (!list) return;
    list.innerHTML = featuredFirst(featuredIn('build')).slice(0, 3).map(({ item, index }) =>
        cardHTML(item, { category: 'build', index, variant: 'tile', showBadge: false, compact: true })).join('');
    hydrateThumbnails(list);
    renderFeatureCarousel();
}

// Featured projects in the order they should lead on home (strongest first);
// anything not listed keeps its data.js order after these
const FEATURED_ORDER = ['sharechat', 'intercom', 'wall-of-appreciation', 'epic'];
function featuredFirst(list) {
    const rank = f => { const i = FEATURED_ORDER.indexOf(f.item.slug); return i < 0 ? 99 : i; };
    return [...list].sort((a, b) => rank(a) - rank(b));
}

// Desktop home, left column: one card with the featured projects, hero
// picture on top, ‹ › and dots to flip through them
function renderFeatureCarousel() {
    const box = document.getElementById('homeFeatureCarousel');
    if (!box) return;
    const items = featuredFirst(featuredIn('build')).slice(0, 5);
    if (!items.length) return;
    box.innerHTML = `
        <a class="feature-head" href="#build"><span>Featured work</span><span class="feature-head-all">See all →</span></a>
        <div class="feature-track" tabindex="0" aria-label="Featured work: scroll sideways">${items.map(({ item, index }) => `
            <a class="feature-slide" href="${itemHref(item, index, 'build')}">
                <span class="feature-pic"><img src="${item.featureImage || thumbnailOf(item)}" alt="" loading="lazy"></span>
                <span class="feature-text">
                    <span class="feature-title">${item.title}</span>
                    <span class="feature-meta">${[item.company, item.years].filter(Boolean).join(' · ')}</span>
                    ${item.outcome ? `<span class="feature-line">${item.outcome}</span>` : ''}
                </span>
            </a>`).join('')}
        </div>
        <button type="button" class="feature-btn feature-prev" aria-label="Previous project">‹</button>
        <button type="button" class="feature-btn feature-next" aria-label="Next project">›</button>
        <div class="feature-dots">${items.map((_, i) => `<button type="button" class="feature-dot" data-i="${i}" aria-label="Project ${i + 1}"></button>`).join('')}<span class="feature-count" aria-hidden="true">1 / ${items.length}</span></div>`;
    box.hidden = false;
    const track = box.querySelector('.feature-track');
    // `at` = the slide we're on or moving to, so quick clicks/swipes step one
    // slide each instead of reading a half-scrolled position
    let at = 0;
    const update = () => {
        const i = at;
        box.querySelectorAll('.feature-dot').forEach((d, k) => d.classList.toggle('is-on', k === i));
        box.querySelector('.feature-count').textContent = `${i + 1} / ${items.length}`;
        // it loops, so ‹ › are always on (unless there's only one project)
        box.querySelector('.feature-prev').disabled = items.length < 2;
        box.querySelector('.feature-next').disabled = items.length < 2;
    };
    // Slide by animating scrollLeft ourselves: the browser's smooth scroll
    // stalled part-way against scroll-snap and left the card stuck
    let anim = 0, fade = 0;
    const go = i => {
        at = Math.max(0, Math.min(items.length - 1, i));
        update();
        cancelAnimationFrame(anim);
        clearTimeout(fade);
        track.classList.remove('is-fading');
        const from = track.scrollLeft, to = at * track.clientWidth;
        if (prefersReducedMotion || from === to) { track.scrollLeft = to; anim = 0; return; }
        const start = performance.now(), ms = 320;
        track.classList.add('is-sliding');   // snap off while we move it
        const frame = now => {
            const p = Math.min(1, (now - start) / ms);
            track.scrollLeft = from + (to - from) * (1 - Math.pow(1 - p, 3));
            if (p < 1) anim = requestAnimationFrame(frame);
            else { anim = 0; track.classList.remove('is-sliding'); }
        };
        anim = requestAnimationFrame(frame);
    };
    // ‹ › and sideways swipes loop: past the last card is the first again.
    // That jump is a quick fade, not a slide back past every card.
    const step = dir => {
        const n = items.length, next = (at + dir + n) % n;
        if (next === at + dir || prefersReducedMotion) { go(next); return; }
        cancelAnimationFrame(anim); anim = 0;
        at = next; update();
        track.classList.add('is-fading');
        clearTimeout(fade);
        fade = setTimeout(() => {
            track.scrollLeft = at * track.clientWidth;
            track.classList.remove('is-fading');
        }, 160);
    };
    box.addEventListener('click', e => {
        if (e.target.closest('.feature-prev')) step(-1);
        else if (e.target.closest('.feature-next')) step(1);
        else if (e.target.closest('.feature-dot')) go(+e.target.closest('.feature-dot').dataset.i);
    });
    // Trackpad / mouse: the track doesn't free-scroll (CSS); one sideways swipe
    // = one slide, and the rest of that swipe's momentum is ignored
    let wheelLock = null;
    track.addEventListener('wheel', e => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // up/down: let the page scroll
        e.preventDefault();
        if (!wheelLock && Math.abs(e.deltaX) > 4) step(e.deltaX > 0 ? 1 : -1);
        clearTimeout(wheelLock);
        wheelLock = setTimeout(() => { wheelLock = null; }, 300);
    }, { passive: false });
    track.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    // touch swipes still scroll natively and snap: pick up where they settle
    let settle = null;
    track.addEventListener('scroll', () => {
        clearTimeout(settle);
        if (anim) return;   // our own slide animation, not a finger swipe
        settle = setTimeout(() => { if (anim) return; at = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); update(); }, 150);
    }, { passive: true });
    window.addEventListener('resize', () => { cancelAnimationFrame(anim); anim = 0; track.classList.remove('is-sliding'); track.scrollLeft = at * track.clientWidth; });
    update();
}

// "Currently: …" under the intro, only when it's set in data.js
function renderCurrently() {
    const el = document.getElementById('introCurrently');
    const text = (typeof siteSettings !== 'undefined' && siteSettings.currently || '').trim();
    if (!el) return;
    el.textContent = text ? `Currently: ${text}` : '';
    el.hidden = !text;
}

renderHomeWork();
renderHomeBelow();
renderCurrently();

// Home Recognition card: clicking anywhere on it opens I brag; its own
// "Read the … article ↗" link (a real link) opens the article in a new tab.
// Same for the "What people say" cards, which land on that part of I brag.
function openHomeCard(card) {
    const target = card.dataset.scroll;
    const name = card.dataset.name;
    if (target) {
        // after the section has rendered, go to the part - the very quote that
        // was clicked if we can find it - and again while pictures above it
        // load and push it down
        const land = () => {
            const quote = name && [...contentArea.querySelectorAll('.brag-quote')]
                .find(q => q.querySelector('.brag-quote-name')?.textContent.trim() === name);
            (quote || contentArea.querySelector(target))?.scrollIntoView({ block: 'start' });
        };
        window.addEventListener('hashchange', () => {
            requestAnimationFrame(land);
            const view = location.hash;
            [300, 800, 1500].forEach(t => setTimeout(() => { if (location.hash === view) land(); }, t));
        }, { once: true });
    }
    goTo(card.dataset.href.slice(1));
}
document.getElementById('homeBelow')?.addEventListener('click', e => {
    const card = e.target.closest('[data-href]');
    if (!card || e.target.closest('a')) return;
    openHomeCard(card);
});
document.getElementById('homeBelow')?.addEventListener('keydown', e => {
    const card = e.target.closest('[data-href]');
    if (!card || e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    openHomeCard(card);
});

// Keyboard users: the face also looks toward whatever card or tile has focus
// (it never takes focus itself, so Tab order is untouched)
document.addEventListener('focusin', e => {
    if (touchMode || isMobileDevice() || !onHomePage()) return;
    const target = e.target.closest('.home-work .content-item, .home-tile, .recognition-card');
    const photo = document.getElementById('profileImage');
    if (!target || !photo) return;
    const r = target.getBoundingClientRect();
    const face = faceForPoint(r.left + r.width / 2, r.top + r.height / 2, photo.getBoundingClientRect());
    setFace(face.src, `Profile Picture - ${face.alt}`);
});

// Initial view comes from the URL (home if there's no hash)
route();

