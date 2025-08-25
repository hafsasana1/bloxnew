# Blox Fruits Trading Calculator

## Overview

This is a modern web application for calculating trading values in the Blox Fruits game. The application provides a comprehensive trading calculator, fruit database, and market trends analysis to help players make informed trading decisions. Built with React/TypeScript frontend and Express.js backend, it features a gaming-themed UI with glassmorphism effects and real-time trading calculations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool for fast development and optimized production builds
- Wouter for lightweight client-side routing

**UI Framework & Styling**
- Tailwind CSS for utility-first styling with custom gaming theme colors
- Shadcn/ui component library for consistent, accessible UI components
- Custom CSS variables for theming with gaming-specific color palette (gaming-dark, gaming-blue, gaming-purple, gaming-gold)
- Glassmorphism effects and particle animations for modern gaming aesthetic

**State Management & Data Fetching**
- TanStack React Query for server state management, caching, and data synchronization
- Custom query client configuration with automatic retries and error handling
- React Hook Form with Zod validation for form handling

**Component Architecture**
- Modular component structure with separation of concerns
- Custom hooks for mobile detection and toast notifications
- Reusable UI components following atomic design principles

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for type-safe API development
- RESTful API design with clear endpoint structure
- Custom middleware for request logging and error handling

**Database & ORM**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the primary database (configurable via DATABASE_URL)
- Schema-first approach with automated migrations
- In-memory storage fallback for development/testing

**API Structure**
- `/api/fruits` - CRUD operations for fruit data
- `/api/fruits/search/:query` - Search functionality
- `/api/fruits/rarity/:rarity` - Filter by rarity
- `/api/calculate-trade` - Trading calculation engine
- `/api/market-trends` - Market analysis data

**Data Models**
- Fruits table with trading values, rarity, trends, and metadata
- Trades table for storing calculated trade history
- Zod schemas for runtime validation and type inference

### Development & Deployment

**Development Setup**
- Hot module replacement with Vite development server
- TypeScript strict mode for enhanced type safety
- ESLint and Prettier for code quality (implied by project structure)
- Path aliases for clean imports (@/ for client, @shared for shared types)

**Build Process**
- Client builds to `dist/public` directory
- Server builds with esbuild for Node.js ESM format
- Static asset serving in production mode
- Automatic asset optimization and code splitting

**Environment Configuration**
- Environment-specific database connections
- Development vs production asset serving
- Replit-specific integrations for cloud deployment

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support across frontend and backend
- **Build Tools**: Vite, esbuild, PostCSS, Autoprefixer

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating component variants

### Data & State Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with performance optimization
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting utilities

### Database & Backend
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **@neondatabase/serverless**: Serverless PostgreSQL connection driver
- **Express.js**: Web application framework for Node.js
- **Connect-pg-simple**: PostgreSQL session store for Express

### Development Tools
- **tsx**: TypeScript execution for development server
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment

### Additional Utilities
- **clsx**: Conditional className utility
- **cmdk**: Command menu component
- **embla-carousel-react**: Carousel component for UI
- **nanoid**: Unique ID generation
- **wouter**: Minimalist routing library for React