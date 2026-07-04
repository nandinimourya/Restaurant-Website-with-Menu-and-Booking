# Restaurant-Website-with-Menu-and-Booking
# Ember & Salt 🍽️

A complete, responsive four-page restaurant website built as part of the **Week 4 Minor Project – Complete Web Development Project (Option 1: Restaurant Website)**.

The project showcases a fictional wood-fired restaurant with a distinctive visual identity, responsive design, accessible navigation, and a client-side reservation system.

---

## 📖 Project Overview

### Objective

Design and develop a fully functional business website for a restaurant featuring:

- Multi-page navigation
- Responsive layouts
- Restaurant branding and storytelling
- Interactive reservation form
- Accessibility-focused design

### Website Pages

| Page | Description |
|--------|------------|
| `index.html` | Home page with hero section, philosophy, signature dishes, and operating hours |
| `menu.html` | Full restaurant menu styled as a printed ledger |
| `about.html` | Restaurant story, timeline, and team introduction |
| `contact.html` | Reservation form, contact details, operating hours, and location map |

---

## 🚀 Getting Started

### Prerequisites

No dependencies, build tools, or package managers are required.

This project is built using:

- HTML5
- CSS3
- Vanilla JavaScript

### Installation

Clone or download the repository:

```bash
git clone <repository-url>
cd ember-salt
```

### Run Locally

Open `index.html` directly in a browser, or use a local server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

No API keys, package installations, or environment variables are required.

---

## 📁 Project Structure

```text
ember-salt/
│
├── index.html
├── menu.html
├── about.html
├── contact.html
│
├── css/
│   ├── base.css
│   └── pages.css
│
├── js/
│   ├── nav.js
│   └── contact-form.js
│
├── images/
│   ├── favicon.svg
│   └── ember-line.svg
│
└── README.md
```

### File Responsibilities

#### CSS

| File | Purpose |
|--------|---------|
| `base.css` | Design tokens, typography, header, footer, and buttons |
| `pages.css` | Hero sections, layouts, menu styling, and contact form |

#### JavaScript

| File | Purpose |
|--------|---------|
| `nav.js` | Mobile navigation toggle |
| `contact-form.js` | Reservation form validation |

The codebase is organized by responsibility rather than page, allowing reusable components to remain consistent throughout the site.

---

## 🎨 Design & Technical Features

### Design System

A centralized design system is implemented using CSS custom properties defined in `:root`.

These variables control:

- Color palette
- Typography scale
- Spacing system
- Shared component styling

### Typography

The site uses three complementary typefaces:

| Role | Font |
|--------|------|
| Headings | Fraunces |
| Body Text | Work Sans |
| Labels & Prices | JetBrains Mono |

Fonts are loaded via Google Fonts.

### Layout Techniques

- CSS Grid for multi-column layouts
- Flexbox for navigation and menu rows
- Mobile-first responsive design
- Fluid typography using `clamp()`

### Signature Visual Element

The project includes a custom SVG divider:

```text
images/ember-line.svg
```

This "ember line" visually reinforces the restaurant's wood-fired theme throughout the website.

### Menu Ledger Design

Menu items use Flexbox with a flexible dotted divider between item names and prices, recreating the appearance of a printed restaurant menu without using table layouts.

---

## 📋 Reservation Form Validation

The reservation form is implemented using vanilla JavaScript.

### Validation Rules

| Field | Validation |
|---------|------------|
| Name | Minimum 2 characters |
| Email | Regex email validation |
| Phone | Minimum 7 digits |
| Date | Must be today or later |
| Guests | Between 1 and 20 |

### Features

- Validation on blur
- Validation on submit
- Focuses the first invalid field
- Live success and error messages
- Prevents page reload
- Simulated submission (no backend)

---

## ♿ Accessibility Features

The website follows accessibility best practices:

- Skip-to-content link
- Visible focus indicators using `:focus-visible`
- `aria-current="page"` for active navigation
- Proper `<label>` associations
- Live error messaging
- Decorative SVGs marked with `aria-hidden="true"`
- Support for `prefers-reduced-motion`

---

## 📱 Responsive Design

The website is built mobile-first.

### Responsive Features

- Fluid typography with `clamp()`
- Responsive grid layouts
- Mobile navigation menu
- Single-column layouts on smaller screens

### Tested Viewports

| Device Type | Width |
|------------|--------|
| Mobile | 360px |
| Tablet | 768px |
| Desktop | 1440px |

---

## 🖼️ Image Optimization

This project intentionally avoids raster photography.

All graphics are lightweight SVG assets, including:

- Favicon
- Section dividers
- Decorative elements

### Benefits

- Faster page loads
- Smaller bundle size
- No image compression tooling required

### Future Image Guidelines

If photography is added later:

- Use WebP format
- Keep hero images under 150 KB
- Keep thumbnails under 60 KB
- Add explicit dimensions
- Use lazy loading
- Provide meaningful alt text

---

## 🧪 Cross-Browser Testing

The website was manually tested in:

### Desktop

- Google Chrome
- Mozilla Firefox
- Safari

### Mobile

- Chrome
- Safari

### Tested Functionality

- Navigation toggle
- Sticky header behavior
- Form validation
- Responsive layouts
- Typography scaling
- CSS Grid rendering

---

## 🌐 Deployment

### GitHub Pages

1. Push the project to GitHub.
2. Open **Settings → Pages**.
3. Select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Save changes.

The site will be available at:

```text
https://username.github.io/repository-name/
```

### Netlify

1. Visit Netlify Drop.
2. Drag the project folder into the upload area.
3. Netlify automatically generates a live URL.

No build command or environment variables are required.

---

## 📸 Documentation & Testing Evidence

For project submission, include:

### Screenshots

- Home Page (Desktop & Mobile)
- Menu Page (Desktop & Mobile)
- About Page (Desktop & Mobile)
- Contact Page (Desktop & Mobile)

### Form Testing Evidence

Capture screenshots showing:

- Invalid email rejection
- Invalid date rejection
- Successful reservation submission

Store documentation in a `docs/` folder or include it directly in the repository README.

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- CSS Grid
- Flexbox
- SVG Graphics
- Google Fonts

---

## 📜 Credits

**Ember & Salt**, including its story, menu, staff, and branding, is a fictional concept created solely for academic coursework.

Additional resources:

- OpenStreetMap (Map Embed)
- Google Fonts
  - Fraunces
  - Work Sans
  - JetBrains Mono

---

## 📄 License

This project was created for educational and portfolio purposes.
