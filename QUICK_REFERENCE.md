# Quick Reference - Config & Customization Guide

## 🎨 Most Common Changes

### Change Primary Color (Purple)
**File**: `config.json`
```json
"colors": {
  "primary": "#3f396d"  ← Change to your color
}
```
**Affects**: Navbar brand, headings, links

### Change Secondary Color (Orange)
```json
"colors": {
  "secondary": "#fca61f"  ← Change to your color
}
```
**Affects**: Buttons, hover effects, accents

### Change Accent Color (Blue/Purple)
```json
"colors": {
  "accent": "#6f34fe"  ← Change to your color
}
```
**Affects**: Highlights, hover states, focus

---

## 📝 Update Your Information

### Change Your Name
**File**: `config.json`
```json
"site": {
  "name": "Your Name",
  "profession": "Your Profession",
  "description": "Your bio"
}
```

**File**: `index.html` (Footer)
```html
<h3>Your Name</h3>
```

### Update Social Media
**File**: `config.json`
```json
"social": {
  "email": "your.email@gmail.com",
  "whatsapp": "YOUR_PHONE_NUMBER",
  "linkedin": "https://linkedin.com/...",
  "instagram": "https://instagram.com/...",
  "github": "https://github.com/...",
  "resume": "https://drive.google.com/..."
}
```

### Add New Project
**File**: `config.json`
```json
"projects": [
  {
    "id": 4,
    "title": "Your Project Name",
    "category": "website",  // or "webapp", "game"
    "image": "images/project.png",
    "tags": ["HTML", "CSS", "JavaScript"],
    "description": "Project description",
    "features": ["Feature 1", "Feature 2"],
    "links": {
      "live": "https://project-link",
      "source": "https://github-link"
    }
  }
]
```

---

## 📱 Responsive Breakpoints

### Current Breakpoints
```json
"breakpoints": {
  "mobile": "600px",    // Phones
  "tablet": "768px",    // Tablets
  "desktop": "992px",   // Desktops
  "large": "1200px"     // Large displays
}
```

### Add New Breakpoint
```json
"breakpoints": {
  "ultrawide": "1600px"
}
```

Then use in CSS:
```css
@media (max-width: 1600px) {
  /* styles for ultra-wide screens */
}
```

---

## 🔤 Change Fonts

### Font Family
**File**: `config.json`
```json
"fonts": {
  "family": "Josefin Sans",  ← Change to your font
  "fallback": "sans-serif"
}
```

Update in `index.html` head:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap">
```

### Font Weights
```json
"fonts": {
  "weights": {
    "light": 300,
    "regular": 400,
    "medium": 500,
    "semibold": 600,
    "bold": 700
  }
}
```

---

## 🎬 Animation Speeds

### Change Animation Duration
**File**: `config.json`
```json
"animations": {
  "duration": {
    "fast": "0.2s",      ← Faster animations
    "normal": "0.3s",
    "slow": "1s",        ← Slower animations
    "aos": "1000ms"      ← Page load effect
  }
}
```

### Disable Animations (for accessibility)
Add to CSS:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## 📏 Spacing & Sizing

### Change Component Sizes
**File**: `config.json`
```json
"sizing": {
  "contact": {
    "formWidth": "400px",       ← Form width
    "inputHeight": "50px",      ← Input height
    "textareaHeight": "140px"   ← Textarea height
  }
}
```

### Modify All Spacing
```json
"spacing": {
  "xs": "10px",
  "sm": "15px",
  "md": "20px",
  "lg": "30px",
  "xl": "40px"
}
```

---

## 🎨 Color Palette Reference

### Available Colors
```json
"colors": {
  "primary": "#3f396d",        // Main purple
  "secondary": "#fca61f",      // Orange/gold
  "accent": "#6f34fe",         // Blue-purple
  "dark": "#211e39",           // Very dark
  "white": "#fff",             // White
  "lightGray": "#6c757d",      // Gray
  "errorRed": "#f33a7e",       // Error state
  "whatsappGreen": "#25D366",  // WhatsApp
  "linkedinBlue": "#74C0FC",   // LinkedIn
  "instagramPurple": "#962fbf" // Instagram
}
```

### Add New Color
```json
"colors": {
  "myCustomColor": "#123456"
}
```

Use in CSS:
```css
.element {
  color: var(--color-myCustomColor);
}
```

---

## 🔗 Update Links

### Resume Link
**File**: `config.json`
```json
"social": {
  "resume": "https://drive.google.com/..."
}
```

### Project Links
**File**: `index.html` - Search for project popup buttons:
```html
<a href="https://live-project-link" target="_blank">Live</a>
<a href="https://github-link" target="_blank">Source</a>
```

---

## ♿ Accessibility Quick Fixes

### Add Alt Text to New Images
**File**: `index.html`
```html
<img src="image.png" alt="Descriptive text about this image">
```

### Add ARIA Labels
```html
<button aria-label="Open menu">Menu</button>
<a href="#about" aria-label="Navigate to about section">About</a>
```

### Ensure Color Contrast
Check minimum ratios:
- Regular text: 4.5:1 (white on dark)
- Large text: 3:1
- UI components: 3:1

---

## 🚀 Deployment Checklist

Before deploying, verify:

- [ ] All links work correctly
- [ ] Contact form submits
- [ ] Images load properly
- [ ] Mobile responsive
- [ ] Navigation active states work
- [ ] Popup modals close with Escape key
- [ ] Form validation shows errors
- [ ] All projects display correctly
- [ ] Social media links work
- [ ] Console has no errors
- [ ] Tab navigation works throughout

---

## 📱 Mobile Optimization Quick Tips

### Make Text Larger
```json
"sizing": {
  "home": {
    "h2FontSize": "3rem"  ← Increase for impact
  }
}
```

### Increase Touch Target Size
```json
"sizing": {
  "contact": {
    "inputHeight": "60px"  ← Minimum 44px for mobile
  }
}
```

### Reduce Padding on Mobile
```css
@media (max-width: 600px) {
  .section {
    padding: 20px;  ← Reduce from 50px
  }
}
```

---

## 🐛 Troubleshooting

### Styles Not Applying
1. Clear browser cache (Ctrl+Shift+Delete)
2. Check if CSS file is loaded
3. Verify CSS variable is set in config.json
4. Check for CSS conflicts

### Config Not Loading
1. Check browser console for errors
2. Verify config.json is in root directory
3. Check JSON syntax (no trailing commas)
4. Ensure network request succeeds

### Changes Not Visible
1. Hard refresh page (Ctrl+Shift+R)
2. Check browser DevTools (F12)
3. Verify file was saved
4. Check network tab for 404 errors

---

## 💾 Save & Version Control

### After Making Changes
```bash
git add config.json index.html css/style.css
git commit -m "Update portfolio colors and content"
git push origin feature/optimizing_structure
```

---

## 📞 Support Resources

- **Full Implementation Guide**: `IMPLEMENTATION_GUIDE.md`
- **Optimization Report**: `UI_UX_OPTIMIZATION_REPORT.md`
- **Local Files**:
  - `config.json` - All configuration
  - `index.html` - HTML structure
  - `css/style.css` - Styling
  - `js/script.js` - JavaScript logic
  - `js/config-loader.js` - Config loader

---

## ⏱️ Common Tasks - Time Estimates

| Task | Time | Difficulty |
|------|------|-----------|
| Change colors | 2 min | Easy |
| Update social links | 2 min | Easy |
| Add new project | 5 min | Easy |
| Change fonts | 5 min | Easy |
| Modify spacing | 3 min | Easy |
| Add custom color | 10 min | Medium |
| Create new section | 20 min | Medium |
| Add animation | 15 min | Medium |
| Fix accessibility issue | 10 min | Medium |

---

**Last Updated**: 2026-03-29
**Version**: 2.0
**Status**: Production Ready ✅

