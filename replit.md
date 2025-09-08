# 3D City Viewer Application

## Overview

This is a modern web application that provides an interactive 3D city visualization platform using ArcGIS JavaScript API. The application displays building data with spatial mapping capabilities, allowing users to explore urban environments in both 2D and 3D views. Built with a full-stack TypeScript architecture, it features a React frontend with sophisticated UI components and an Express backend with PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and bundling
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent, modern design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Map Integration**: ArcGIS JavaScript API 4.x for advanced GIS capabilities and 3D visualization

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with JSON responses
- **Development Mode**: Integrated Vite middleware for seamless full-stack development
- **Error Handling**: Centralized error middleware with proper HTTP status codes

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Dedicated schemas for users and buildings with geospatial data support
- **Validation**: Zod schemas for runtime type checking and API request validation
- **Migrations**: Drizzle Kit for database schema management and migrations

### Key Features
- **3D Visualization**: Toggle between 2D map and 3D scene views
- **Building Data**: Comprehensive building information including height, floors, use type, and geospatial coordinates
- **Interactive Controls**: Height multiplier adjustments, building visibility toggles, and map tools
- **Responsive Design**: Mobile-optimized interface with touch-friendly controls
- **Real-time Updates**: Live coordinate tracking and building count display

### Component Architecture
- **Map Components**: Modular map visualization with SceneView, ViewControls, MapTools, and StatusBar
- **UI Components**: Comprehensive component library with consistent theming and accessibility
- **Custom Hooks**: Specialized hooks for ArcGIS integration and mobile detection
- **Shared Schema**: Type-safe data models shared between frontend and backend

## External Dependencies

### Core Libraries
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm** & **drizzle-kit**: Modern TypeScript ORM with excellent PostgreSQL support
- **@tanstack/react-query**: Powerful server state management for React applications
- **express**: Minimalist web framework for Node.js backend

### UI & Styling
- **@radix-ui/react-***: Accessible, unstyled UI primitives for building design systems
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Type-safe component variants for consistent styling
- **lucide-react**: Beautiful, customizable icon library

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking for enhanced developer experience
- **zod**: Runtime type validation and schema parsing
- **@replit/vite-plugin-***: Replit-specific development enhancements

### GIS & Mapping
- **esri-loader**: Dynamic loading of ArcGIS JavaScript API modules
- **ArcGIS JavaScript API 4.28**: Professional-grade mapping and GIS capabilities

### Session & Storage
- **connect-pg-simple**: PostgreSQL session store for Express applications
- **nanoid**: Secure, URL-safe unique identifier generation

The application architecture emphasizes type safety, developer experience, and scalability while providing a rich, interactive mapping experience for exploring urban building data.