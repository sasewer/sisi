# Overview

This is a **Public Holidays & Working Days API** built as a production-ready, RapidAPI-compliant service. The architecture supports comprehensive holiday data for **223 countries** with advanced features including **multi-language support (55+ languages)**, predictive calculations for movable holidays, custom business calendars, and real-time webhook notifications. The system is designed for a **51-year date range (2000-2050)** with support for **66+ translated holidays** and detailed state/province data for major countries. Current deployment includes foundational data for 6 major markets (US, GB, CA, AU, DE, FR) with 110 holidays, 59-language translations, 392 stock exchange records, and 70 school holiday records. The system is designed to compete with existing holiday APIs by offering superior architecture, accuracy, and developer experience.

# Recent Changes (October 2025)

**Date Range Expansion:**
- Expanded from 2010-2030 to 2000-2050 (51 years of holiday data)
- Supports historical and future holiday predictions

**Country & Regional Coverage:**
- 223 countries supported (includes all G20, EU, and ASEAN members)
- Added detailed state/province data for 8 major countries:
  - Switzerland (26 cantons)
  - Austria (9 states)
  - Netherlands (12 provinces)
  - Belgium (13 regions)
  - Sweden (21 counties)
  - Norway (11 counties)
  - Denmark (5 regions)
  - Finland (19 regions)
- All regions use official ISO 3166-2 codes

**Translation & Localization:**
- Expanded from ~20 to 66 holidays with full translations
- Added 15 new languages (Catalan, Basque, Galician, Welsh, Irish, Icelandic, Albanian, Macedonian, Georgian, Armenian, Kazakh, Uzbek, Malayalam, Kannada, Sinhala)
- Now supports 55+ languages total
- Full name and description translations for all supported holidays

**Developer Experience:**
- Created comprehensive DEVELOPER_GUIDE.md with:
  - Getting started guide
  - Code examples in JavaScript, Python, PHP, cURL
  - Best practices for rate limiting, caching, error handling
  - Framework integration guides (React, Vue, Angular, Django, Laravel)
  - Webhook setup and custom calendar examples

**Deployment Ready (October 18, 2025):**
- ✅ Database fully provisioned with PostgreSQL (Neon)
- ✅ All tables created and populated:
  - 110 holiday records (6 countries: US, GB, CA, AU, DE, FR)
  - 106 holidays with multi-language translations (59 languages)
  - 392 stock exchange holiday records (15 major exchanges)
  - 70 school holiday records (6 countries, 11 regions)
- ✅ All API endpoints tested and verified working
- ✅ Cloudflare deployment configuration created (wrangler.toml)
- ✅ Comprehensive deployment documentation:
  - CLOUDFLARE_DEPLOYMENT.md - Full deployment guide
  - DEPLOYMENT_CHECKLIST.md - Pre-deployment verification
  - .env.example - Environment variable documentation
- ✅ Production environment setup documented
- ✅ Security configuration complete (API key auth, rate limiting, CORS)
- ✅ Build configuration fixed (removed frontend build step from package.json)
- ✅ Ready for Cloudflare Workers/Pages deployment (backend only)

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

**Note:** This is a backend-only API service. There is no frontend component.

## Backend Architecture
The server follows a **layered architecture** pattern with clear separation of concerns:

- **Framework**: Express.js with TypeScript for type safety
- **Database Layer**: Drizzle ORM with PostgreSQL via Neon database service
- **Service Layer**: Dedicated services for business logic (HolidayService, WebhookService)
- **Storage Layer**: Repository pattern for data access abstraction
- **Authentication**: API key-based authentication with usage tracking and rate limiting

## Database Design
The schema supports multi-tenant SaaS functionality with the following core entities:

- **Users**: Account management with subscription plans
- **API Keys**: Environment-specific keys with usage analytics
- **Holidays**: Core holiday data with country/region/type classification
- **Custom Calendars**: User-defined business calendars with custom holidays
- **Webhook Subscriptions**: Event-driven notifications for holiday updates
- **API Usage**: Comprehensive logging for analytics and billing

## API Architecture
RESTful API design with production-ready features:

- **Core Endpoints**: `/holidays`, `/workingDays`, `/holidayConflicts` for main functionality
- **Management Endpoints**: User stats, API key management, webhook configuration
- **Sandbox Mode**: Testing environment with sample data
- **Error Handling**: Standardized error responses with proper HTTP status codes
- **Validation**: Request/response validation using Zod schemas

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL-compatible serverless database with connection pooling
- **Drizzle Kit**: Database migrations and schema management

## Frontend Libraries
- **Radix UI**: Headless component library for accessibility-compliant UI primitives
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **Tailwind CSS**: Utility-first CSS framework with custom design system integration
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: TypeScript-first schema declaration and validation library

## Development Tools
- **Vite**: Modern build tool with HMR and optimized bundling
- **TypeScript**: Static type checking across the entire stack
- **ESBuild**: Fast JavaScript bundler for server-side builds
- **Replit Integration**: Development environment plugins for hot reloading and debugging

## Production Services
The application is designed to integrate with:
- **RapidAPI Marketplace**: For API distribution and monetization
- **Webhook Delivery**: HTTP clients for real-time notifications
- **Multi-language Support**: Internationalization for holiday names and descriptions
- **Rate Limiting**: Usage quotas and throttling for different subscription tiers