# Design Guidelines: Veterina Trebnje - Modern Veterinary Clinic Website

## Design Approach

**Selected Framework**: Reference-Based (Healthcare/Service Provider)
Drawing inspiration from: Modern healthcare platforms (ZocDoc interface clarity), Airbnb's approachability, and Apple HIG's clean professionalism

**Design Philosophy**: Trust-building through clarity and warmth. Veterinary services require balancing professional credibility with emotional comfort for pet owners.

---

## Typography System

**Font Stack**:
- Primary: Inter (Google Fonts) - Body text, UI elements
- Display: Plus Jakarta Sans (Google Fonts) - Headlines, hero sections

**Hierarchy**:
- Hero Headlines: 56px-72px (font-bold)
- Section Titles: 36px-48px (font-semibold)
- Subsections: 24px-28px (font-medium)
- Body: 16px-18px (font-normal, leading-relaxed)
- Captions: 14px (font-normal)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 8, 16, and 24
- Micro spacing: p-4, gap-4
- Component spacing: p-8, m-8
- Section spacing: py-16, py-24
- Large gaps: gap-16

**Grid Structure**: max-w-7xl container, responsive columns (1-col mobile → 2-3-col desktop)

---

## Core Pages & Layouts

### Homepage
**Hero Section** (80vh):
- Large hero image showing warm veterinarian-pet interaction
- Overlaid headline with blurred-background CTA buttons
- Emergency contact banner (subtle, always visible)

**Services Grid** (3-column desktop):
- Icon + Title + Brief description cards
- Includes: General care, Surgery, Preventive care, Emergency, Diagnostics, Dental

**Team Section** (2-column alternating):
- Veterinarian photos with credentials
- Humanizing descriptions

**Trust Indicators**:
- Years of experience counter
- Number of pets treated
- Client testimonials (2-column cards with pet owner photos)

**Appointment CTA Section**:
- Bold, full-width section with phone number, online booking button
- Operating hours prominently displayed

### Services Pages
- Detail pages for each service category
- Before/after examples where appropriate
- Pricing transparency sections
- Related services cross-links

### About/Team Page
- Individual veterinarian profiles (grid layout)
- Clinic history timeline
- Facility photos gallery (masonry grid)

### Contact/Location
- 2-column: Contact form + Map/Info
- Multiple contact methods prominently displayed
- Emergency procedures section

---

## Component Library

**Navigation**:
- Sticky header with logo, main nav, prominent "Book Appointment" CTA
- Mobile: Hamburger menu with slide-in panel
- Emergency contact always visible (top banner or header integration)

**Cards**:
- Service cards: Rounded corners (rounded-xl), subtle shadow, icon-title-description
- Team cards: Photo-first, name-credentials-specialty
- Testimonial cards: Quote-author-pet photo

**Forms**:
- Appointment booking: Multi-step with progress indicator
- Contact forms: Clean, spacious, clear labels above inputs
- Input styling: border-2, rounded-lg, focus states with ring

**Buttons**:
- Primary: Solid, rounded-lg, font-semibold, py-3 px-8
- Secondary: Outlined version
- Blurred backgrounds when overlaying images

**Icons**: Heroicons (outline for UI, solid for emphasis)

---

## Images

**Hero Image**: Full-width, warm veterinarian examining a happy pet (dog or cat), natural lighting, professional yet approachable atmosphere

**Service Section Images**: Icons for each service (Heroicons medical-themed)

**Team Photos**: Professional headshots with pets, neutral backgrounds

**Facility Images**: Clean, modern clinic interior shots for About section

**Testimonial Images**: Pet owner headshots or owner-with-pet photos

---

## Special Features

**Emergency Alert System**: Dismissible banner for urgent announcements (red accent, high contrast)

**Pet Health Resources**: Blog/tips section with card-based layout

**Online Booking Integration**: Multi-step form with service selection, date/time picker, pet info

**Language Toggle**: Slovenian/English switcher (prominent in header)

---

## Mobile-First Considerations

- Stack all multi-column sections to single column
- Larger touch targets (min 44px height)
- Simplified navigation
- Click-to-call phone numbers
- Collapsible sections for service details

---

## Accessibility

- High contrast text (WCAG AA minimum)
- Focus indicators on all interactive elements
- Semantic HTML structure
- Alt text for all pet/medical images
- Keyboard navigation support

---

This design creates a professional, trustworthy, yet warm digital presence that makes pet owners feel confident choosing Veterina Trebnje for their animal care needs.