# onSAT Fleet Management System

## Overview

This repository contains a full-stack web application for onSAT, a fleet management and telematics company that provides satellite-powered tracking solutions. The application serves as both a marketing website and a platform for API integration, featuring modern React frontend with Express.js backend architecture.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom theming via shadcn/ui components
- **State Management**: TanStack Query for server state, React Context for language management
- **Build Tool**: Vite with custom configuration for development and production
- **UI Components**: Radix UI primitives with shadcn/ui design system

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM for schema management
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Authentication**: Simple in-memory storage (development setup)
- **External APIs**: Zoho CRM integration for lead management

### Key Components

#### Database Layer
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` for type sharing between frontend/backend
- **Migrations**: Managed via Drizzle Kit with output to `./migrations`
- **Connection**: Environment-based DATABASE_URL configuration

#### API Structure
- **Base Route**: `/api/*` for all backend endpoints
- **Contact Form**: POST `/api/contact` with Zod validation
- **Zoho Integration**: GET `/api/zoho/test-token` for CRM connectivity testing
- **Error Handling**: Centralized error middleware with status code management

#### Frontend Features
- **Multi-language Support**: English, French, Spanish, Arabic, Chinese
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Library**: Comprehensive UI components (accordions, dialogs, forms, etc.)
- **Animation System**: Custom intersection observer hooks for scroll animations
- **Theme System**: JSON-based theming with professional variant

## Data Flow

1. **User Interaction**: Frontend components handle user interactions
2. **API Requests**: TanStack Query manages server state and caching
3. **Backend Processing**: Express routes validate and process requests
4. **Database Operations**: Drizzle ORM handles database queries
5. **External Integration**: Zoho API calls for lead management
6. **Response Handling**: JSON responses with proper error handling

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe database operations
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight routing for React
- **node-fetch**: HTTP client for server-side requests

### UI Dependencies
- **@radix-ui/***: Headless UI components for accessibility
- **tailwindcss**: Utility-first CSS framework
- **@replit/vite-plugin-shadcn-theme-json**: Theme management
- **lucide-react**: Icon library

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production
- **drizzle-kit**: Database schema management

## Deployment Strategy

### Development Environment
- **Dev Server**: `npm run dev` runs tsx for hot reloading
- **Database**: Drizzle Kit push for schema synchronization
- **Vite Integration**: Middleware mode for seamless frontend/backend development

### Production Build
- **Frontend**: Vite build outputs to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Database**: Environment variable-based configuration
- **Static Assets**: Served via Express static middleware

### Environment Configuration
- **DATABASE_URL**: Required for PostgreSQL connection
- **ZOHO_CLIENT_ID**: OAuth client ID for Zoho integration
- **ZOHO_CLIENT_SECRET**: OAuth client secret
- **ZOHO_REFRESH_TOKEN**: Long-lived token for API access

## Changelog
- June 27, 2025. Initial setup
- July 3, 2025. Implemented SMTP email functionality for contact form with nodemailer integration
- July 3, 2025. Fixed SMTP SSL configuration issue - port 465 now correctly uses SSL, email delivery working
- July 3, 2025. Implemented beautiful HTML email templates for all forms with professional design, responsive layouts, and comprehensive auto-replies
- July 3, 2025. Fixed home page content visibility issue by adding missing animation CSS classes for all components
- July 3, 2025. Added Developer form email functionality with dedicated API endpoint and beautiful HTML templates
- July 3, 2025. Fixed IndustriesSection and TestimonialsSection content visibility by adding missing animation CSS classes
- July 3, 2025. Updated case study images with authentic onSAT fleet photos and created professional company logos for case study clients
- July 3, 2025. Created comprehensive Culture page with company values, work environment, benefits, and diversity sections, linked from About page
- July 3, 2025. Improved navigation dropdown behavior with 150ms hover delay and better persistence when moving between menu items
- July 3, 2025. Created comprehensive demo request form with onboarding questions, email functionality, and integrated popup dialog on case studies page
- July 7, 2025. Redesigned Developer page with working API documentation - updated from old getLiveData to new token-based authentication system with generateAccessToken, getTokenBaseLiveData, getDriverBehavior, and getFuelData endpoints
- July 7, 2025. Created comprehensive Agent page for people who activate installed assets - includes certification program, installation process, technical requirements, and training modules with footer navigation link
- July 8, 2025. Implemented agent authentication system requiring administrator-provided agent numbers for accessing the agent portal - includes PostgreSQL database with agent and session tables, secure session management, and authentication UI

## User Preferences

Preferred communication style: Simple, everyday language.