# SSIN - Somali Social Impact Network Website

A production-quality, responsive React website for SSIN (Somali Social Impact Network) built with React, React Router, and Tailwind CSS.

## Features

- **Multi-page SPA** with React Router navigation
- **Fully responsive** design (mobile, tablet, desktop)
- **Modern UI** with Tailwind CSS styling
- **Clean component architecture** with reusable components
- **Accessible** semantic HTML structure
- **Smooth animations** and hover effects

## Tech Stack

- React 18.2.0
- React Router DOM 6.20.0
- Tailwind CSS 3.3.6
- Vite 5.0.8

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── main.jsx                 # Entry point
├── App.jsx                  # Main app component
├── index.css                # Global styles with Tailwind
├── router/
│   └── AppRoutes.jsx        # Route configuration
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx       # Navigation bar with dropdowns
│   │   ├── Footer.jsx       # Footer component
│   │   └── PageHeader.jsx   # Reusable page header
│   ├── home/
│   │   ├── HeroSection.jsx
│   │   ├── ProgramHighlights.jsx
│   │   ├── ImpactHighlights.jsx
│   │   ├── PartnersStrip.jsx
│   │   └── CallToActionBanner.jsx
│   └── shared/
│       ├── StatCard.jsx
│       ├── ProgramCard.jsx
│       └── ImpactStoryCard.jsx
└── pages/
    ├── Home.jsx
    ├── About.jsx
    ├── Programs.jsx
    ├── Impact.jsx
    ├── GetInvolved.jsx
    ├── Resources.jsx
    └── Contact.jsx
```

## Brand Colors

- **Primary**: #0B3C5D (deep social impact blue)
- **Secondary**: #00A7A7 (teal)
- **Accent**: #F9A826 (warm gold accent)
- **Background**: #F5F7FA (light grey/blue)
- **Text Main**: #0F172A (slate-900)
- **Text Muted**: #6B7280 (gray-500)

## Pages

1. **Home** - Hero section, program highlights, impact stats, stories, partners, CTA
2. **About** - Who we are, mission & vision, approach, where we work
3. **Programs** - All program areas with descriptions and activities
4. **Impact** - Impact stats, timeline, success stories
5. **Get Involved** - Volunteer, partner, donate, careers sections
6. **Resources** - Stories, reports, news, gallery
7. **Contact** - Contact info cards and contact form

## Notes

- All styling is done with Tailwind CSS utility classes
- The contact form currently logs to console (no backend integration)
- Partner logos and gallery images are placeholders
- All navigation links are functional with React Router

