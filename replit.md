# JobMatch VR - Career Matching Platform

## Overview

JobMatch VR is a gamified career matching platform that combines personality-based job matching with virtual reality job fairs. Users play interactive games to discover jobs that fit their personality and skills, build gaming-style profiles with levels and achievements, and explore virtual company booths in VR environments. The platform bridges the gap between traditional job searching and immersive experiences, making career discovery engaging and personalized.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing without unnecessary complexity
- **Styling**: Tailwind CSS 4.1 with custom design system featuring dark/light themes and HSL color variables
- **State Management**: TanStack React Query for server state management, eliminating need for Redux
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Icons**: Lucide React and React Icons for consistent iconography

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: Nodemon with ts-node for hot reloading during development
- **Storage**: In-memory storage implementation with interface abstraction for easy database migration
- **API Design**: RESTful endpoints with Zod schema validation
- **CORS**: Enabled for cross-origin requests between frontend and backend

### Data Storage Solutions
- **Current**: In-memory storage using JavaScript objects and arrays
- **Schema**: Drizzle ORM with PostgreSQL schema definitions ready for database migration
- **Validation**: Zod schemas for runtime type validation and data integrity
- **Structure**: Users, jobs, companies, matches, and VR sessions with relational data modeling

### Authentication and Authorization
- **Current State**: No authentication implemented (development phase)
- **Future Ready**: User schema includes unique email constraints for future auth integration
- **Session Management**: Placeholder for VR session tracking and user state management

### VR Integration Architecture
- **Session Tracking**: VR session entities to monitor user interactions in virtual environments
- **Company Booths**: Virtual booth URLs and VR-enabled flags for companies
- **User State**: isInVR boolean for tracking user's current environment
- **Interaction Data**: JSON storage for VR interaction analytics and user behavior

### Game System Architecture
- **Personality Assessment**: Question-based matching system with personality type classification
- **Skills Evaluation**: Technical and soft skills assessment through interactive questions
- **Gamification**: Level progression, experience points, achievements, and badge system
- **Matching Algorithm**: Logic to correlate personality types with job requirements and company culture

## External Dependencies

### Core Dependencies
- **@tanstack/react-query**: Server state management and caching
- **drizzle-orm**: Type-safe ORM with PostgreSQL integration ready
- **zod**: Runtime schema validation and TypeScript integration
- **express**: Web application framework for API server
- **cors**: Cross-Origin Resource Sharing middleware

### UI and Styling
- **tailwindcss**: Utility-first CSS framework with custom design system
- **autoprefixer**: PostCSS plugin for vendor prefix automation
- **lucide-react**: Feather-style icon library
- **react-icons**: Popular icon libraries collection

### Development Tools
- **vite**: Build tool and development server with HMR
- **typescript**: Static type checking and modern JavaScript features
- **nodemon**: Development server with automatic restart
- **ts-node**: TypeScript execution for Node.js

### Form Management
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation library resolvers including Zod

### Routing
- **wouter**: Minimalist routing library for React applications

### Future Database Integration
- **drizzle-zod**: Integration between Drizzle ORM and Zod schemas
- **PostgreSQL**: Planned database with schema already defined for users, jobs, companies, matches, and VR sessions