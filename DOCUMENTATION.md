# 📷 Frame Fame Picture — Project Documentation

> **Stack:** React 18 · Vite · Plain CSS  
> **Studio:** Frame Fame Picture, Mumbai  
> **Contact:** framefamecapture@outlook.com · +91 80978 51342

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Folder Structure](#2-folder-structure)
3. [How to Run Locally](#3-how-to-run-locally)
4. [How to Build for Production](#4-how-to-build-for-production)
5. [Component Reference](#5-component-reference)
6. [Data File — siteData.js](#6-data-file--sitedatajs)
7. [Gallery — Adding / Removing Photos](#7-gallery--adding--removing-photos)
8. [Changing Brand Name or Logo Icon](#8-changing-brand-name-or-logo-icon)
9. [CSS Variables (Theme Colors & Fonts)](#9-css-variables-theme-colors--fonts)
10. [Responsive Breakpoints](#10-responsive-breakpoints)
11. [Change Log](#11-change-log)

---

## 1. Project Overview

Frame Fame Picture is a **single-page photography portfolio website** built with React and Vite. It includes:

| Section | Description |
|---|---|
| **TopBar** | Scrolling announcement banner at the very top |
| **Navbar** | Sticky navigation with mobile sidebar |
| **Hero** | Auto-sliding full-screen image carousel with stats |
| **About** | Studio intro with floating image layout |
| **Gallery** | Filterable photo grid with lightbox viewer |
| **Services** | Three service cards (Newborn, Milestone, Outdoor/Family) |
| **Process** | Four-step booking process |
| **Testimonials** | Client reviews carousel |
| **CTA Banner** | Call-to-action strip |
| **Contact** | WhatsApp/email contact form + info cards |
| **Footer** | Links, newsletter subscribe, copyright |
| **Lightbox** | Full-screen image viewer (keyboard + swipe support) |
| **Popup** | Timed booking popup modal |

---

## 2. Folder Structure

```
Frame-Fame-Picture/
├── index.html                  ← Browser tab title + favicon
├── vite.config.js              ← Vite build config
├── package.json
│
├── public/
│   └── gallery/                ← ALL actual photo files go here
│       ├── All/                ← General / mixed photos
│       ├── NewBorn/            ← Newborn session photos
│       ├── Family/             ← Family session photos
│       └── outdoor/            ← Outdoor session photos
│
└── src/
    ├── main.jsx                ← React entry point
    ├── App.jsx                 ← Root component (assembles all sections)
    │
    ├── assets/
    │   └── css/
    │       └── index.css       ← ALL styles (global + per-component)
    │
    ├── data/
    │   └── siteData.js         ← ⭐ Single source of truth for all content
    │
    ├── hooks/
    │   └── useAnimations.js    ← Custom hooks: scroll, counter, smooth scroll
    │
    └── components/
        ├── TopBar.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Gallery.jsx
        ├── Lightbox.jsx
        ├── LightboxContext.jsx
        ├── Services.jsx
        ├── Process.jsx
        ├── Testimonials.jsx
        ├── CtaBanner.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Popup.jsx
```

---

## 3. How to Run Locally

```bash
# Step 1 — Install dependencies (only needed once)
npm install

# Step 2 — Start the dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

> **Note:** The `node_modules/` folder is NOT included in the zip. You must run `npm install` before `npm run dev`.

---

## 4. How to Build for Production

```bash
npm run build
```

This creates a `dist/` folder. Upload the contents of `dist/` to your hosting provider (Netlify, Vercel, cPanel, etc.).

> ⚠️ The photos in `public/gallery/` are automatically copied into `dist/gallery/` during the build.

---

## 5. Component Reference

### `TopBar.jsx`
- Scrolling marquee banner at the top of the page.
- Text is hardcoded inside the component (`"Now Booking for Summer 2026"`).
- To change the text, edit line 15 inside `TopBar.jsx`.

---

### `Navbar.jsx`
- Sticky navbar. Becomes white/scrolled style after 60px of scroll.
- On **mobile (≤768px):** hamburger button opens a slide-in sidebar from the right.
- Sidebar has a **✕ close button** inside the header.
- No dark backdrop — background content stays visible when sidebar is open.
- Nav links come from `siteData.js → navLinks`.

---

### `Hero.jsx`
- Full-screen slideshow. Images come from `siteData.js → heroSlides` (Pexels URLs).
- Animated stat counters come from `siteData.js → heroStats`.
- Auto-advances every 5 seconds. Has prev/next arrows and dot indicators.

---

### `Gallery.jsx`
- Filter buttons generated from `siteData.js → galleryFilters`.
- Photo grid generated from `siteData.js → galleryItems`.
- Clicking any photo opens the **Lightbox**.
- `tall: true` on an item makes it span 2 grid rows (taller card).

---

### `Lightbox.jsx` + `LightboxContext.jsx`
- Full-screen image viewer that wraps the whole app via React Context.
- **Keyboard:** `←` `→` to navigate, `Esc` to close.
- **Mobile:** Swipe left/right to navigate.
- **Browser back button:** also closes the lightbox.

---

### `Services.jsx`
- Three service cards from `siteData.js → services`.
- Pricing lines are **commented out** in `siteData.js` — uncomment to show prices.

---

### `Contact.jsx`
- WhatsApp button composes a pre-filled message.
- Email button opens the default mail client.
- Contact details from `siteData.js → contactInfo`.
- Social links from `siteData.js → socialLinks`.

---

### `Popup.jsx`
- Appears automatically after **5 seconds** on first visit.
- Has a 30-minute cooldown using `sessionStorage` so it doesn't re-appear on every page refresh.
- To change the delay: find `setTimeout(() => setShow(true), 5000)` in `Popup.jsx` and change `5000` (milliseconds).

---

## 6. Data File — `siteData.js`

> **This is the most important file.** Almost all website content lives here. You rarely need to touch any component file to update content.

### Sections in siteData.js

| Export | What it controls |
|---|---|
| `heroSlides` | Background images for the hero carousel |
| `heroStats` | The animated counter numbers (Happy Families, Years, Photos) |
| `aboutImages` | The two floating images in the About section |
| `aboutFeatures` | The three feature icons + descriptions below the About text |
| `galleryFilters` | Filter button labels in the Gallery |
| `galleryItems` | Each photo card in the Gallery grid |
| `services` | The three service/package cards |
| `processSteps` | The 4-step booking process cards |
| `testimonials` | Client review cards |
| `contactInfo` | Address, phone, email, hours |
| `socialLinks` | Instagram, Facebook, Pinterest, WhatsApp links |
| `sessionOptions` | Dropdown options in the booking form |
| `navLinks` | Navbar menu links |
| `quickLinks` | Footer quick links |
| `sessionLinks` | Footer session type links |
| `popupImage` | Image shown in the popup modal |
| `ctaImage` | Background image of the CTA banner strip |

### Pexels Helper Function

```js
const px = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
```

This builds a Pexels image URL. To use a different Pexels photo, find the photo ID from the URL `pexels.com/photo/PHOTO-TITLE-ID/` and replace the number.

---

## 7. Gallery — Adding / Removing Photos

### Step 1 — Put the photo in the right folder

```
public/
└── gallery/
    ├── NewBorn/    ← for newborn photos
    ├── Family/     ← for family photos
    └── outdoor/    ← for outdoor photos
```

### Step 2 — Add an entry in `siteData.js`

```js
{ id: 11, category: 'newborn', title: 'Sweet Dreams', img: '/gallery/NewBorn/MY_PHOTO.JPG', tall: false },
```

| Field | Options | Meaning |
|---|---|---|
| `id` | any unique number | just needs to be unique |
| `category` | `'newborn'` / `'outdoor'` / `'family'` | controls which filter shows it |
| `title` | any text | shown in the hover overlay |
| `img` | path starting with `/gallery/...` | must match the actual file in `public/` |
| `tall` | `true` / `false` | `true` = takes up 2 row heights in the grid |

### To Remove a Photo

Simply delete its object from the `galleryItems` array in `siteData.js`.

---

## 8. Changing Brand Name or Logo Icon

### Brand Name
Search and replace `"Frame Fame Picture"` in:
- `src/components/Navbar.jsx` (appears twice — main logo + sidebar header)
- `src/components/Footer.jsx`
- `src/components/About.jsx`
- `src/components/Contact.jsx`
- `src/components/Popup.jsx`
- `index.html` (browser tab `<title>`)

### Logo Icon
The logo icon is a Font Awesome camera icon: `<i className="fas fa-camera logo-icon" />`.

To change it to a different Font Awesome icon, replace `fa-camera` with any icon name from [fontawesome.com/icons](https://fontawesome.com/icons). The icon appears in:
- `Navbar.jsx` — twice (main logo + mobile sidebar)
- `Footer.jsx` — once

### Browser Tab Icon (Favicon)
Edit `index.html`:
```html
<link rel="icon" href="data:image/svg+xml,<svg ...><text ...>📷</text></svg>" />
```
Replace `📷` with any emoji, or replace the whole `href` with a path to a `.ico` / `.png` file placed in `public/`.

---

## 9. CSS Variables (Theme Colors & Fonts)

All colors and design tokens are defined at the top of `src/assets/css/index.css`:

```css
:root {
  --coral:        #E8846A;   /* Primary accent color (buttons, highlights) */
  --coral-dark:   #D4694F;   /* Darker coral (hover states) */
  --coral-light:  #FDF0EC;   /* Very light coral (backgrounds) */
  --cream:        #FBF8F4;   /* Warm off-white background */
  --warm-white:   #FFFDF9;   /* Slightly warmer white */
  --text-dark:    #2D2A32;   /* Headings */
  --text-body:    #5A5662;   /* Body text */
  --text-muted:   #9B96A3;   /* Captions, labels */
  --border:       #EDE8E3;   /* Dividers, card borders */
}
```

To change the brand color, just update `--coral` and `--coral-dark`.

---

## 10. Responsive Breakpoints

| Breakpoint | Target |
|---|---|
| Default (no media query) | Desktop — 1200px+ |
| `@media (max-width: 1024px)` | Tablet landscape |
| `@media (max-width: 768px)` | Tablet portrait / large mobile |
| `@media (max-width: 480px)` | Small mobile |

### Mobile Navbar Behavior
- **≤ 768px:** Desktop nav links hide, hamburger button (☰) appears.
- Clicking ☰ slides in the right-side panel (`transform: translateX(0)`).
- Clicking ✕ inside the panel or any nav link closes it.
- Background page content stays **fully visible** (no dark overlay).

---

## 11. Change Log

| Date | Change |
|---|---|
| Apr 2026 | Initial project build — React + Vite setup |
| Apr 2026 | **Bug fix:** Gallery image paths corrected from `dist/` to `public/gallery/` subfolders |
| Apr 2026 | **Feature:** Mobile sidebar close (✕) button added |
| Apr 2026 | **Bug fix:** Sidebar now uses `transform` instead of `right: -100%` — no longer leaks into view on mobile browsers |
| Apr 2026 | **Feature:** Dark backdrop removed from mobile nav — background content stays visible |
| Apr 2026 | **Content:** Milestone gallery category removed; photos redistributed to Family and Outdoor |
| Apr 2026 | **Branding:** "Little Wonders" renamed to "Frame Fame Picture" across all files |
| Apr 2026 | **Branding:** Logo icon changed from `✿` flower to `fa-camera` (Font Awesome camera icon) |
| Apr 2026 | **Branding:** Browser tab favicon updated to 📷 camera emoji |
