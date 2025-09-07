# Overview

DocuSage FE is a Next.js 15 frontend application built with React 19 and TypeScript. The project uses the modern App Router architecture and is styled with Tailwind CSS v4. It's configured specifically for development in Replit environments with optimized CORS settings and proxy support. The application appears to be in its initial scaffolding stage, ready for feature development.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Framework
- **Next.js 15**: Uses the App Router architecture for modern routing and server-side rendering capabilities
- **React 19**: Latest React version providing improved performance and developer experience
- **TypeScript**: Full type safety with strict compiler settings for better code reliability

## Styling and UI
- **Tailwind CSS v4**: Utility-first CSS framework using the new inline theme configuration
- **Geist Fonts**: Optimized font loading using Next.js font optimization for both sans and mono variants
- **Dark Mode Support**: CSS variables-based theme switching with automatic dark mode detection

## Development Configuration
- **Replit Optimization**: Custom Next.js configuration with wildcard CORS headers and allowed origins for seamless Replit development
- **Turbopack**: Enabled for faster builds using `--turbopack` flag
- **Custom Dev Server**: Configured to run on all interfaces (0.0.0.0) on port 5000 for Replit compatibility

## Build and Deployment
- **Static Generation**: Leverages Next.js static generation capabilities
- **Vercel Ready**: Pre-configured for easy Vercel deployment
- **Image Optimization**: Next.js Image component with security-focused CSP settings

## Code Quality
- **ESLint**: Configured with Next.js recommended rules for code quality enforcement
- **Strict TypeScript**: Enabled strict mode with path mapping for clean imports using `@/*` aliases

# External Dependencies

## Core Framework Dependencies
- **Next.js 15.5.2**: Main framework providing SSR, routing, and build optimization
- **React 19.1.0**: Core UI library with latest concurrent features
- **React DOM 19.1.0**: DOM rendering for React components

## Development Tools
- **TypeScript ^5**: Static type checking and enhanced developer experience
- **Tailwind CSS ^4**: Utility-first CSS framework with PostCSS integration
- **ESLint ^9**: Code linting with Next.js specific configurations

## Font Integration
- **Google Fonts (Geist)**: Automatically optimized font loading through Next.js font system

## Potential Integrations
The project structure suggests readiness for additional integrations such as:
- Database connections (configured for potential Drizzle ORM usage)
- Authentication systems
- API integrations
- State management solutions