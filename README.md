# Personal Website

A simple, responsive personal website with an easy-to-modify structure.

## Features

- **Header**: Social media links (Twitter, Instagram, LinkedIn, Resume)
- **Sidebars**: Large category buttons on left and right
- **Center**: Profile picture that changes based on selected category
- **Responsive**: Works on all screen sizes

## How to Customize

### Update Social Media Links

Edit the links in `index.html` in the header section:
```html
<a href="https://twitter.com/yourhandle" target="_blank" class="social-link" title="Twitter">Twitter</a>
<a href="https://instagram.com/yourhandle" target="_blank" class="social-link" title="Instagram">Instagram</a>
<a href="https://linkedin.com/in/yourhandle" target="_blank" class="social-link" title="LinkedIn">LinkedIn</a>
<a href="/resume.pdf" target="_blank" class="social-link" title="Resume">Resume</a>
```

### Add Your Profile Picture

1. Add your default profile picture as `profile.jpg` in the root directory
2. The image will display in the center section

### Add Category Images

1. Create an `images` folder in the root directory
2. Add images for each category (e.g., `write.jpg`, `build.jpg`, `paint.jpg`, etc.)
3. Update the image paths in `script.js` in the `categoryData` object if needed

### Adding New Categories

1. Add a new button in `index.html` in either the left or right sidebar:
```html
<button class="sidebar-btn" data-category="newcategory">I do something new</button>
```

2. Add the category data in `script.js` in the `categoryData` object:
```javascript
const categoryData = {
    // ... existing categories
    newcategory: {
        name: "I do something new",
        image: "images/newcategory.jpg"
    }
};
```

3. Add the corresponding image file in the `images` folder

## File Structure

- `index.html` - Main HTML structure
- `styles.css` - All styling (responsive design included)
- `script.js` - JavaScript for interactivity and image switching
- `profile.jpg` - Default profile picture (add your own)
- `images/` - Folder for category-specific images (create this folder)
  - `write.jpg`
  - `build.jpg`
  - `paint.jpg`
  - etc.

## Responsive Design

The website is fully responsive and adapts to:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (480px - 768px)
- Small Mobile (< 480px)

On mobile devices, the sidebars become horizontal scrollable bars.

## Customization

- Colors: Edit the color values in `styles.css`
- Fonts: Change the `font-family` in `styles.css`
- Layout: Modify the grid layout in `.main-content` in `styles.css`

