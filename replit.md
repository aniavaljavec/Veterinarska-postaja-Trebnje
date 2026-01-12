# Veterina Trebnje - Veterinary Clinic Website

## Overview

This is a modern veterinary clinic website for "Veterinarska Postaja Trebnje" (Veterinary Station Trebnje), a Slovenian veterinary practice established in 1960. The site serves as an informational platform for pet owners and livestock farmers, showcasing services, staff, working hours, news, and contact information.

The application is built as a full-stack TypeScript project with a React frontend and Express backend, designed with a healthcare-focused UI emphasizing trust, clarity, and warmth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite with HMR support

The frontend follows a component-based architecture:
- `pages/` - Route-level components (Home, Storitve, Osebje, DelovniCas, Novice, Kontakt)
- `components/` - Reusable UI components organized by type:
  - `ui/` - Base shadcn/ui components
  - `layout/` - Layout components (Header, Footer, Container, PageHeader)
  - `sections/` - Page sections (HeroSection, ServicesPreview, TeamPreview, ContactCTA)
  - `cards/` - Card components (ServiceCard, TeamMemberCard, NewsCard)
  - `shared/` - Shared utility components (HoursTable, ImageGallery)
- `data/` - Static data files (services, team members, working hours)

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful JSON API under `/api` prefix
- **Development**: Vite middleware integration for HMR
- **Production**: Static file serving from built assets

Current API endpoints:
- `GET /api/news` - Fetch all news articles
- `GET /api/news/:id` - Fetch single news article

### Data Storage
- **Schema Definition**: Zod schemas in `shared/schema.ts` for type-safe validation
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Current Storage**: In-memory storage implementation (`MemStorage`) with seeded sample data
- **Database Ready**: PostgreSQL configuration in place via `drizzle.config.ts`

The storage layer uses an interface pattern (`IStorage`) allowing easy transition from in-memory to database storage.

### Design System
- **Typography**: Inter (body) + Plus Jakarta Sans (display)
- **Color Palette**: Medical/healthcare-focused with teal primary (`hsl(194 38% 47%)`) and sage secondary
- **Component Style**: shadcn/ui "new-york" style with CSS variables for theming
- **Responsive**: Mobile-first with breakpoints at 640px, 768px, 1024px, 1280px

## External Dependencies

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/\***: Accessible UI primitives (dialog, dropdown, tabs, etc.)
- **lucide-react**: Icon library
- **wouter**: Lightweight routing
- **class-variance-authority**: Component variant management
- **embla-carousel-react**: Carousel functionality
- **react-day-picker**: Date picker component
- **date-fns**: Date formatting utilities

### Backend Libraries
- **express**: Web server framework
- **drizzle-orm**: Database ORM
- **drizzle-zod**: Zod schema generation from Drizzle
- **zod**: Runtime validation
- **connect-pg-simple**: PostgreSQL session store (available)

### Build & Development
- **vite**: Frontend build tool and dev server
- **tsx**: TypeScript execution for development
- **esbuild**: Production server bundling
- **drizzle-kit**: Database migration tooling

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- Database schema push available via `npm run db:push`

### External Services
- **Google Fonts**: Inter and Plus Jakarta Sans font families loaded via CDN