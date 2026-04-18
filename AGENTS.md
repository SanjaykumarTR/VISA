# Prime Go International - Visa Services Website

## Project Overview

A premium modern startup company website for visa and immigration services, built with React.js, Tailwind CSS, Bootstrap, Framer Motion, and React Router.

## Tech Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS 3, Bootstrap 5
- **Animations**: Framer Motion 11
- **Routing**: React Router DOM 6
- **Icons**: Lucide React 0.468
- **Carousel**: Swiper 11
- **Build Tool**: Vite 6

## Folder Structure

```
src/
├── assets/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── ServiceCard.jsx
│   ├── CountryCard.jsx
│   ├── TestimonialCarousel.jsx
│   ├── FAQAccordion.jsx
│   ├── FloatingButtons.jsx
│   └── BackToTop.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Countries.jsx
│   ├── EligibilityForm.jsx
│   ├── Contact.jsx
│   ├── Blog.jsx
│   └── FAQ.jsx
├── data/
│   ├── servicesData.js
│   ├── countriesData.js
│   ├── testimonialsData.js
│   ├── faqData.js
│   └── blogData.js
├── App.jsx
├── main.jsx
└── index.css
```

## Available Pages/Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, services, countries, testimonials |
| `/about` | About | Company story, team, timeline |
| `/services` | Services | All 9 visa services |
| `/countries` | Countries | 42 countries with filtering |
| `/eligibility-form` | Eligibility | Multi-step form (6 steps) |
| `/contact` | Contact | Contact form, info, map |
| `/blog` | Blog | Blog listing |
| `/faq` | FAQ | FAQ accordion |

## UI Features

- Glassmorphism cards
- Gradient blobs background
- Smooth scroll animations
- Floating buttons (WhatsApp, Appointment, Chatbot)
- Multi-step eligibility form with validation
- Progress bar on form
- Toast notifications
- Testimonial carousel
- Country filtering by region

## Theme Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#0A1F44` | Background |
| Secondary | `#00D4FF` | Accents, CTAs |
| Accent | `#F5C542` | Highlights |

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Key Features

- Responsive design (mobile-first)
- Multi-step eligibility form
- Country search & filter
- FAQ accordion
- Blog listing
- Service cards with images
- Testimonial carousel
- WhatsApp/Appointment floating buttons
- Chatbot widget

## SEO

- Semantic HTML
- Meta tags
- Lazy loading images
- Proper alt text