# Mahabharatha for Kids - Landing Page

## Overview

This is a landing page application for "Mahabharatha for Kids", a children's book that retells India's greatest epic in child-friendly language with beautiful illustrations. The application serves as a marketing platform to showcase the book, collect email subscriptions for free samples, handle physical book requests, and provide information about the author and content.

The application is built as a modern full-stack web application with a React frontend and Express.js backend, designed to convert visitors into customers through engaging content and clear calls-to-action.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom design tokens for Indian cultural themes (warm oranges, deep blues)
- **State Management**: TanStack Query for server state management and API interactions
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API endpoints for email subscriptions and physical book requests
- **Validation**: Zod schemas shared between frontend and backend for consistent validation
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reload with Vite integration for seamless development experience

### Data Storage Solutions
- **Database**: PostgreSQL configured for production deployment
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **Development Storage**: In-memory storage implementation for development and testing
- **Connection**: Neon Database serverless PostgreSQL for scalable cloud deployment

### Database Schema Design
The application uses three main entities:
- **Users**: Basic user authentication structure (prepared for future auth features)
- **Email Subscriptions**: Captures email addresses with subscription type (free sample or newsletter)
- **Physical Book Requests**: Stores complete contact information including name, email, address, and phone for book delivery

### External Dependencies
- **Database Provider**: Neon Database for serverless PostgreSQL hosting
- **UI Components**: Radix UI primitives for accessibility-compliant components
- **Font Provider**: Google Fonts (Poppins, Inter, Fira Code) for typography hierarchy
- **Image Assets**: Unsplash and Pixabay for placeholder images and illustrations
- **Development Tools**: Replit integration for cloud development environment

### API Endpoints
- `POST /api/email-subscription`: Validates and stores email subscriptions with type classification
- `POST /api/physical-book-request`: Processes physical book orders with complete address information

### Design System
The application implements a cohesive design system with:
- **Cultural Color Palette**: Warm oranges (primary), deep blues (secondary), and neutral backgrounds
- **Typography Hierarchy**: Poppins for headings, Inter for body text, maintaining Indian aesthetic
- **Component Consistency**: Standardized spacing, shadows, and interactive states
- **Responsive Design**: Mobile-first approach with tablet and desktop optimizations

### Performance Optimizations
- **Code Splitting**: Vite's automatic code splitting for optimal load times
- **Asset Optimization**: Image optimization and lazy loading for better user experience
- **Caching Strategy**: TanStack Query provides intelligent caching for API responses
- **Bundle Optimization**: Tree-shaking and module bundling for minimal production builds