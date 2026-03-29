# 📋 Complete Config Mapping Reference

## Function-by-Function Breakdown

### ✅ populateHomeSection()
**What it does**: Updates home section with name, title, and description

**Config values used**:
```json
"site": {
  "name": "Karthi G"           → .c-orange element text
  "profession": "UI Developer" → Added to description
  "description": "..."         → Home description text
},
"social": {
  "resume": "https://..."      → Resume button href
}
```

**HTML Elements Updated**:
- `.home-title .c-orange` → Site name
- `.home-description` → Profession + description
- `.c-btn.h-btn` → Resume link

**Example**:
```
Config: "name": "Alice Developer"
Result: <h2>Hello! I Am <br/><span>Alice Developer</span></h2>
```

---

### ✅ populateSkillsSection()
**What it does**: Generates all skill boxes and items from config array

**Config values used**:
```json
"skills": [
  {
    "category": "Frontend",     → Skill box heading
    "items": [
      {
        "name": "React",        → Skill name text
        "image": "images/skills/s9.png"  → Skill icon
      }
    ]
  }
]
```

**HTML Elements Updated**:
- `.skill-group` → Completely replaced with generated content

**Generated HTML**:
```html
<!-- For each skill category -->
<div class="skill-box">
  <h2>Frontend</h2>
  <div class="skill-left">
    <!-- For each skill item -->
    <div class="skill">
      <img src="images/skills/s9.png" alt="React Logo">
      <p>React</p>
    </div>
  </div>
</div>
```

**Example**:
```json
Add to config:
{
  "category": "New Category",
  "items": [
    { "name": "New Skill", "image": "path/to/image.png" }
  ]
}
Result: New skill box appears on page
```

---

### ✅ populateProjectsSection()
**What it does**: Generates all project cards and popups from config array

**Config values used**:
```json
"projects": [
  {
    "id": 1,                    → Popup ID (popup-box{id})
    "title": "Ecommerce...",    → Project title
    "category": "webapp",       → Filter class + filter button
    "image": "images/ecommerce.png"  → Card image
    "tags": ["HTML&CSS", "JavaScript"],  → Badges
    "description": "...",       → Short description
    "features": ["Feature 1"],  → Popup features list
    "links": {
      "live": "https://...",    → Live demo link
      "source": "https://..."   → Source code link
    }
  }
]
```

**HTML Elements Updated**:
- `.portfolio-body` → Completely replaced with generated rows
- `#myBtnContainer` → Filter buttons generated

**Generated HTML Per Project**:
```html
<div class="post col-md-4 {category} all col-10">
  <div class="card">
    <img src="{image}" alt="{title}...">
    <div class="card-body">
      <h4>{title}</h4>
      <span class="badge">{tag}</span>

      <div class="popup" id="popup-box{id}">
        <div class="content">
          <h2>{title}</h2>
          <img src="{image}">
          <p>{description}</p>
          <h4>Features:</h4>
          <ul>
            <li>{feature}</li>
          </ul>
          <a href="{live}">Live</a>
          <a href="{source}">Source</a>
        </div>
      </div>

      <button onclick="togglePopup({id})">More..</button>
    </div>
  </div>
</div>
```

**Example**:
```json
Add to config:
{
  "id": 4,
  "title": "New Project",
  "category": "website",
  "image": "images/project.png",
  "tags": ["React", "CSS"],
  "description": "My new project",
  "features": ["Feature A", "Feature B"],
  "links": {
    "live": "https://newproject.com",
    "source": "https://github.com/newproject"
  }
}
Result: New project card + popup + filter button
```

---

### ✅ populateEducationSection()
**What it does**: Generates all education entries from config array

**Config values used**:
```json
"education": [
  {
    "id": 1,
    "institution": "PSNA College...",  → School/college name
    "degree": "Bachelor of Engineering",  → Degree name
    "period": "2020-2024",             → Date range
    "grade": "8.31 CGPA",              → Grade/score
    "description": "..."               → Long description
  }
]
```

**HTML Elements Updated**:
- `.edu` → Filled with education boxes

**Generated HTML Per Education**:
```html
<div class="edu-box">
  <h5>{institution}</h5>
  <h6>{degree}</h6>
  <h6><small>{period}</small></h6>
  <h6>Grade: <small>{grade}</small></h6>
  <p>{description}</p>
</div>
```

---

### ✅ populateFormSection()
**What it does**: Updates contact form with API key and placeholders

**Config values used**:
```json
"forms": {
  "web3formsKey": "6ad9db6...",  → Form API key
  "placeholders": {
    "name": "Your Name",         → Name input placeholder
    "email": "Your Email",       → Email input placeholder
    "message": "Your Message"    → Textarea placeholder
  },
  "submitText": "Submit"         → Button text
}
```

**HTML Elements Updated**:
- `input[name="access_key"]` → value attribute
- `input[name="name"]` → placeholder
- `input[name="email"]` → placeholder
- `textarea[name="message"]` → placeholder
- `button[type="submit"]` → text content

---

### ✅ populateFooter()
**What it does**: Updates footer with name and copyright

**Config values used**:
```json
"site": {
  "name": "Karthi G",           → Footer h3 text
  "copyright": "Copyright 2024..." → Footer p text
}
```

**HTML Elements Updated**:
- `footer h3` → Site name
- `footer p` → Copyright text

---

### ✅ populateSocialLinks()
**What it does**: Generates or updates social media links

**Config values used**:
```json
"social": {
  "email": "your@email.com",      → mailto: link
  "whatsapp": "8807884016",       → wa.me link
  "linkedin": "https://...",      → LinkedIn link
  "instagram": "https://...",     → Instagram link
  "github": "https://..."         → GitHub link (if used)
}
```

**HTML Elements Updated**:
- `.social-links` → Generated with all links

**Generated HTML**:
```html
<a href="mailto:{email}" class="rounded-pill dribble">
  <i class="fa-regular fa-envelope"></i>
</a>
<a href="https://wa.me/{whatsapp}" class="rounded-pill whatsapp">
  <i class="bi bi-whatsapp"></i>
</a>
<a href="{linkedin}" class="rounded-pill behance" target="_blank">
  <i class="fa-brands fa-linkedin"></i>
</a>
<a href="{instagram}" class="rounded-pill dribble" target="_blank">
  <i class="fa-brands fa-instagram"></i>
</a>
```

---

### ✅ setCSSVariables()
**What it does**: Applies all colors and spacing as CSS variables

**Config values used**:
```json
"colors": {
  "primary": "#3f396d",       → --color-primary
  "secondary": "#fca61f",     → --color-secondary
  "accent": "#6f34fe",        → --color-accent
  // ... all 15+ colors
},
"spacing": {
  "xs": "10px",               → --spacing-xs
  "sm": "15px",               → --spacing-sm
  // ... all spacing values
}
```

**CSS Changes**:
```css
/* These become available to CSS */
:root {
  --color-primary: #3f396d;
  --color-secondary: #fca61f;
  /* etc... */
}

/* Used in CSS like: */
.navbar-brand {
  color: var(--color-primary);
}
```

---

## 📍 Quick Lookup: Where to Edit

| What You Want to Change | Config Path | File |
|------------------------|-------------|------|
| Your name everywhere | `site.name` | config.json |
| Your job title | `site.profession` | config.json |
| Home description | `site.description` | config.json |
| Resume link | `social.resume` | config.json |
| Page title/meta | `site.title`, `site.description` | config.json |
| Copyright text | `site.copyright` | config.json |
| **Skills** | `skills[]` | config.json |
| Add/remove skill | Add/remove from `skills.items` | config.json |
| **Projects** | `projects[]` | config.json |
| Add new project | Add object to `projects` | config.json |
| Project links | `projects[].links` | config.json |
| **Education** | `education[]` | config.json |
| Add education | Add object to `education` | config.json |
| **Social Links** | `social.*` | config.json |
| Email | `social.email` | config.json |
| WhatsApp | `social.whatsapp` | config.json |
| LinkedIn | `social.linkedin` | config.json |
| Instagram | `social.instagram` | config.json |
| **Contact Form** | `forms.*` | config.json |
| Form API key | `forms.web3formsKey` | config.json |
| Form placeholders | `forms.placeholders` | config.json |
| **Colors** | `colors.*` | config.json |
| Change primary color | `colors.primary` | config.json |
| Error red | `colors.errorRed` | config.json |

---

## 🔗 Data Flow Diagram

```
config.json (Single Source of Truth)
    ↓
config-loader.js loads config
    ↓
    ├─→ setCSSVariables() → CSS (colors & spacing)
    ├─→ populateSiteMetadata() → Page title & meta
    ├─→ populateHomeSection() → Home section
    ├─→ populateSkillsSection() → Skills section
    ├─→ populateProjectsSection() → Projects + filters
    ├─→ populateEducationSection() → Education section
    ├─→ populateFormSection() → Contact form
    ├─→ populateFooter() → Footer
    └─→ populateSocialLinks() → Social media
         ↓
    All sections display with config values
         ↓
    User sees updated portfolio
```

---

## 🎯 Update Examples

### Example 1: Change Name
```json
// BEFORE
"site": {
  "name": "Karthi G"
}

// AFTER
"site": {
  "name": "John Developer"
}

// RESULT
// Home: "Hello! I Am John Developer"
// Footer: "John Developer"
// Page title: "John Developer - Portfolio"
```

### Example 2: Add New Skill Category
```json
// Add to "skills" array
{
  "category": "Backend",
  "items": [
    { "name": "Node.js", "image": "images/skills/nodejs.png" },
    { "name": "Express", "image": "images/skills/express.png" }
  ]
}

// RESULT
// New skill box "Backend" appears with 2 skills
```

### Example 3: Add New Project
```json
// Add to "projects" array
{
  "id": 4,
  "title": "Chat Application",
  "category": "webapp",
  "image": "images/chat.png",
  "tags": ["React", "Node.js", "Socket.io"],
  "description": "Real-time chat app with Socket.io",
  "features": [
    "Real-time messaging",
    "User authentication",
    "Message history"
  ],
  "links": {
    "live": "https://chat-demo.com",
    "source": "https://github.com/chat-app"
  }
}

// RESULT
// New project card appears
// "webapp" filter button appears if not already there
// Popup with all details appears when "More.." clicked
```

### Example 4: Change All Colors
```json
// Change primary color from purple to blue
"colors": {
  "primary": "#0066cc"  // Changed from #3f396d
}

// RESULT
// All purple text becomes blue
// Navbar brand: blue
// Links: blue
// Buttons: new accent color
// All uses of --color-primary update
```

---

## ✅ Verification Checklist

Use this to verify your config-driven setup is working:

```
□ Change site.name → Home title updates
□ Change site.description → Home description updates
□ Change colors.primary → Primary color changes everywhere
□ Add project → New project card appears
□ Add skill → New skill box appears
□ Add education → New education box appears
□ Change social.email → Email link updates
□ Change forms.web3formsKey → Form works with new key
□ Change site.copyright → Footer copyright updates
□ Change colors.accent → Accent color changes
```

---

## 🚀 You're Ready!

Your portfolio is now fully config-driven. Every change you make in config.json will instantly reflect on your website!

**Remember**: No need to edit HTML anymore - just update config.json! 🎉

