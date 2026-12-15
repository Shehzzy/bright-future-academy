# Bright Future Academy

A modern, multi-page school website built with **React 19**, **React Router 7**, **Vite**, **Tailwind CSS v4** and **Lucide** icons.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build
```

Requires Node.js 20.19+ (or 22.12+).

## Pages and routes

| Route              | Page                                                                             |
| ------------------ | -------------------------------------------------------------------------------- |
| `/`                | Home: every section from the brief                                               |
| `/about`           | Intro, mission/vision/values, history timeline, stats, full leadership & faculty |
| `/academics`       | Detailed program sections (`#early-years`, `#primary`, `#middle`, `#secondary`)  |
| `/admissions`      | Process, requirements, FAQs and the inquiry form (`#apply`)                      |
| `/campus-life`     | Experiences, clubs, filterable photo gallery with lightbox                      |
| `/news`            | News list with category filter, upcoming events, loading/error states            |
| `/news/:slug`      | Article page with related news                                                   |
| `/contact`         | Contact cards, Google Map, contact form                                          |
| `*`                | 404 page                                                                         |

## Project structure

```
src/
├── App.jsx                 # Routes
├── main.jsx                # BrowserRouter
├── index.css               # Tailwind v4 theme (royal blue, sunshine yellow, orange, navy)
├── data/                   # ALL content: site.js, programs.js, events.js,
│                           # testimonials.js, faculty.js, campusLife.js
├── lib/
│   ├── api.js              # Mock API (news, forms, newsletter). Swap for real fetch() calls
│   ├── validators.js       # Form validation rules
│   ├── format.js           # Date helpers
│   └── images.js           # Responsive image URLs
├── hooks/                  # useForm, useAsync, useCountUp, useInView, useScrolled, useLockBody, usePageTitle
├── pages/                  # Home, About, Academics, Admissions, CampusLife, News, NewsArticle, Contact, NotFound
└── components/
    ├── layout/             # Layout, Navbar, Footer (with newsletter), ScrollManager
    ├── cards/              # ProgramCard, NewsCard, TestimonialCard, FacultyCard
    ├── sections/           # Hero, Intro, ProgramsSection, WhyChooseUs, Stats, CampusLifeSection,
    │                       # Gallery, AdmissionSteps, AdmissionForm, FacultySection, NewsSection,
    │                       # TestimonialsCarousel, CTASection, ContactSection
    └── ui/                 # Button, SectionTitle, PageHeader, FormField, Modal, Lightbox, Img,
                            # Reveal, Shapes, Stars, Logo, SocialIcon, AsyncStates
```

## Connecting a backend

All data access goes through `src/lib/api.js`. Every function already returns a Promise, and the UI already shows loading, error and retry states. Replace the mock bodies with real `fetch()` calls, and the components work unchanged.

## Before going live

- **Demo content:** statistics, staff, testimonials, news, dates, address, phone and emails are placeholders in `src/data/`. Replace them with the school's real information.
- **Photos:** images are Unsplash photo ids served at responsive sizes. Replace them with your own photos (full URLs or files in `/public`).
- **Hosting:** this is a single-page app with client-side routes. `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included so deep links like `/news/annual-sports-day-2026` work on refresh.
