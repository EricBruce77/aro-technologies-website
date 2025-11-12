# ARO Technologies Inc. - Website

A modern marketing site for ARO Technologies Inc. built with Next.js 15, React 19, Tailwind CSS, and TypeScript. Features a responsive single-page homepage with dynamic dashboard detail pages for services, capabilities, and projects. The UI mirrors the navy, sky-blue, and gold palette from https://arotech.ca/.

## Features

### Core Features
- Modern, responsive layout powered by Tailwind CSS
- Smooth-scrolling homepage with anchored sections (#home, #about, #services, etc.)
- Dynamic dashboard routes for Services, Capabilities, and Projects
- Brand-aware hero, services, capabilities, projects, testimonials, and contact sections
- Accessible navigation with sticky header and mobile menu
- Optimized imagery through `next/image`
- Functional contact form with POST API endpoint

### Dashboard Detail Pages
- **Services Dashboard**: In-depth pages for each of 4 core services (Automation & Controls, Electrical Services, Design & Drafting, Instrumentation)
- **Capabilities Dashboard**: Detailed pages for each of 4 key capabilities (Programming & Integration, Electrical Design & Installation, Technical Drafting & Design, Instrumentation & Calibration)
- **Projects Dashboard**: Case study pages for 6 completed projects with challenge/solution/results structure
- **Shared Layout**: All dashboard pages include breadcrumb navigation and "Back to Home" button
- **SEO Optimized**: Dynamic metadata generation for each detail page

## Getting Started

### Prerequisites

- Node.js 18+
- npm (included with Node) or another package manager

### Installation

```bash
npm install
npm run dev
```

Open http://localhost:3000 (or http://localhost:3001 if port 3000 is in use) in your browser.

### Development Server

The dev server will automatically use an available port if 3000 is occupied. Check the terminal output for the actual URL.

## Project Structure

```
aro-technologies-website/
|-- app/
|   |-- api/
|   |   |-- contact/
|   |       |-- route.ts           # POST endpoint for contact form
|   |-- services/
|   |   |-- [slug]/
|   |       |-- page.tsx           # Dynamic service detail pages
|   |-- capabilities/
|   |   |-- [slug]/
|   |       |-- page.tsx           # Dynamic capability detail pages
|   |-- projects/
|   |   |-- [slug]/
|   |       |-- page.tsx           # Dynamic project detail pages
|   |-- globals.css                # Global styles and utility classes
|   |-- layout.tsx                 # Root layout + fonts + metadata
|   |-- page.tsx                   # Homepage composition
|-- components/
|   |-- Navbar.tsx                 # Global navigation with absolute path hash anchors
|   |-- DashboardLayout.tsx        # Shared layout for dashboard pages
|   |-- Hero.tsx                   # Hero section
|   |-- About.tsx                  # About section
|   |-- Services.tsx               # Services cards (links to dashboards)
|   |-- Capabilities.tsx           # Capabilities accordion (links to dashboards)
|   |-- Projects.tsx               # Projects cards (links to dashboards)
|   |-- Testimonials.tsx           # Testimonials section
|   |-- Contact.tsx                # Contact form
|   |-- Footer.tsx                 # Footer
|-- data/
|   |-- services.ts                # Centralized services data
|   |-- capabilities.ts            # Centralized capabilities data
|   |-- projects.ts                # Centralized projects data
|-- public/
|   |-- publiclogo-arotech.png     # Company logo
|-- tailwind.config.ts             # Tailwind theme + palette
|-- next.config.ts                 # Next.js configuration
|-- .eslintrc.json                 # ESLint configuration
```

## Architecture Overview

### Homepage Sections

The homepage (`app/page.tsx`) is a single-page application with smooth scrolling to anchored sections:

1. **Hero** - Brand-forward gradient hero with KPIs and CTAs
2. **About** - Company background and certification callouts
3. **Services** - Four-card overview with links to service detail pages
4. **Capabilities** - Accordion-style cards with expandable details and links
5. **Projects** - Industry showcase with clickable cards leading to case studies
6. **Testimonials** - Social proof and stats banner
7. **Contact** - Contact information, certification badge, and functional inquiry form

### Dynamic Dashboard Routes

The site uses Next.js dynamic routes with the `[slug]` pattern to generate detail pages:

#### Services Dashboard (`/services/[slug]`)
- Routes: `/services/automation-controls`, `/services/electrical-services`, `/services/design-drafting`, `/services/instrumentation`
- Features: Hero section, stats, detailed features, process steps, technologies, benefits, CTA
- Data source: `data/services.ts`

#### Capabilities Dashboard (`/capabilities/[slug]`)
- Routes: `/capabilities/programming-integration`, `/capabilities/electrical-design`, `/capabilities/technical-drafting`, `/capabilities/instrumentation-calibration`
- Features: Hero section, stats, overview, core capabilities, benefits, process overview, tools & technologies, CTA
- Data source: `data/capabilities.ts`

#### Projects Dashboard (`/projects/[slug]`)
- Routes: `/projects/automotive-assembly`, `/projects/food-packaging`, `/projects/pharmaceutical-cleanroom`, etc.
- Features: Hero with project image, stats, challenge/solution/results sections, key achievements, technologies, project details, client testimonial, CTA
- Data source: `data/projects.ts`

### Navigation Architecture

#### Important Navigation Requirements

All navbar links use **absolute paths with hash anchors** to ensure proper navigation from any route:

```typescript
// ✅ CORRECT - Works from any route
<a href="/#home">Home</a>
<a href="/#services">Services</a>

// ❌ INCORRECT - Fails from dashboard routes
<a href="#home">Home</a>
<a href="#services">Services</a>
```

**Why this matters**: When on a dashboard route like `/services/automation-controls`, relative hash links (`#home`) would append to the current path (`/services/automation-controls/#home`) instead of navigating to `/#home`. Absolute paths (`/#home`) ensure correct navigation from dashboard pages back to the homepage.

#### Dashboard Layout Features

All dashboard pages use the `DashboardLayout` component which provides:

1. **Back to Home Button**: Prominent blue bar at the top with "← Back to Home" link
2. **Breadcrumb Navigation**: Hierarchical breadcrumbs (Home > Section > Detail)
3. **Consistent Styling**: Shared layout ensures visual consistency across all detail pages

### Contact Form API

The contact form submits to `/api/contact` (POST endpoint):

**Request Body**:
```json
{
  "name": "string",
  "email": "string (validated)",
  "phone": "string (optional)",
  "message": "string"
}
```

**Validation**:
- All fields except phone are required
- Email must match regex pattern
- Returns 400 for validation errors

**Response**:
```json
{
  "success": true,
  "message": "Form submission received"
}
```

**Implementation**: Currently logs to console. Ready to integrate with email service (SendGrid, Resend, etc.) or CRM.

## Data Management

### Adding New Items

All content is centralized in data files for easy management:

#### Adding a New Service
1. Open `data/services.ts`
2. Add a new service object to the `services` array:
```typescript
{
  slug: 'your-service-slug',
  icon: YourIcon, // from react-icons
  title: 'Service Title',
  summary: 'Brief description',
  description: 'Full description',
  features: ['Feature 1', 'Feature 2'],
  detailedFeatures: [...],
  benefits: [...],
  technologies: [...],
  processSteps: [...],
  stats: [...]
}
```
3. The route `/services/your-service-slug` will be automatically generated

#### Adding a New Capability
Follow the same pattern in `data/capabilities.ts`

#### Adding a New Project
Follow the same pattern in `data/projects.ts`

## Testing & Quality

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

ESLint is configured with Next.js recommended rules. The configuration is in [.eslintrc.json](.eslintrc.json).

### Testing Navigation (Recommended)

Key navigation flows to test manually:

1. **Homepage Navigation**: All navbar links should scroll to sections
2. **Dashboard Navigation**:
   - Click service/capability/project cards to reach detail pages
   - Verify "Back to Home" button works
   - Verify breadcrumbs navigate correctly
   - Test navbar links from dashboard pages (should return to homepage)
3. **Contact Form**: Submit form and verify console logs request

### Future Testing Enhancements

Consider adding automated tests with:
- **Cypress** or **Playwright** for E2E navigation tests
- **Jest** for component unit tests
- **React Testing Library** for integration tests

## Customization

### Theme Colors
Edit `primary`, `industrial`, and `accent` palettes in [tailwind.config.ts](tailwind.config.ts):

```typescript
colors: {
  primary: {
    50: '#e6f0ff',
    // ... customize blue shades
  },
  industrial: {
    dark: '#1e2936',    // Navy
    steel: '#3d4d5c',   // Steel blue
    // ...
  },
  accent: {
    gold: '#d4af37',    // Gold accent
  }
}
```

### Content Updates
- **Homepage sections**: Edit components in `components/` directory
- **Dashboard data**: Update data files in `data/` directory
- **Contact information**: Update in [components/Footer.tsx](components/Footer.tsx) and [components/Contact.tsx](components/Contact.tsx)

### Images
- Replace placeholder images in project data
- Update `next.config.ts` if adding new image domains
- Place company assets in `public/` directory

## Production Build

```bash
npm run build
npm start
```

The build process generates static pages for all dashboard routes using `generateStaticParams()`.

## Contact Information

ARO Technologies Inc.  
35 Stewart Rd., Collingwood, ON  
Phone: 705.446.0648  
Email: aro@arotech.ca  
ECRA/ESA: 7005451

## License

Copyright (c) 2025 ARO Technologies Inc. All rights reserved.
