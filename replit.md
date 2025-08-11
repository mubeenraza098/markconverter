# Overview

This is a full-stack Markdown to HTML converter web application built with React (frontend) and Express.js (backend). The application allows users to input Markdown content and receive real-time HTML conversion with customizable output settings including CSS frameworks, code highlighting, and themes. The application features a modern, responsive design using shadcn/ui components and Tailwind CSS.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library with Radix UI primitives for consistent, accessible components
- **Styling**: Tailwind CSS for utility-first styling with custom CSS variables for theming
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Framework**: Express.js with TypeScript running in ESM mode
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database provider
- **Markdown Processing**: Marked library for converting Markdown to HTML
- **File Uploads**: Multer middleware for handling file uploads with memory storage
- **Session Management**: Built-in session handling with PostgreSQL session store

## Database Schema
The application uses PostgreSQL with two main tables:
- **users**: Stores user authentication data with UUID primary keys
- **markdown_files**: Stores Markdown content, HTML output, conversion settings, and timestamps

## Key Features
- **Real-time Conversion**: Live Markdown to HTML conversion as users type
- **Customizable Output**: Support for CSS frameworks (Bootstrap, Tailwind), code highlighting (Prism, Highlight.js), and themes
- **File Upload**: Support for uploading .md, .markdown, and .txt files
- **Responsive Design**: Mobile-friendly interface with collapsible panels
- **Dark/Light Mode**: Theme switching with system preference detection
- **Session Persistence**: User sessions stored in PostgreSQL for scalability

## Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **TypeScript**: Full type safety across frontend, backend, and shared schemas
- **Code Quality**: ESLint and TypeScript strict mode for code consistency
- **Database Migrations**: Drizzle Kit for schema migrations and database management

# External Dependencies

## Core Frameworks & Runtime
- **@neondatabase/serverless**: Serverless PostgreSQL database connection for Neon
- **express**: Web framework for the Node.js backend
- **react**: Frontend UI library
- **vite**: Build tool and development server

## Database & ORM
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: CLI tool for database schema management and migrations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **@radix-ui/***: Headless UI component primitives (accordion, dialog, select, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating component variants
- **lucide-react**: Icon library for React components

## Form & Validation
- **react-hook-form**: Form handling library for React
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod

## Data Fetching & State Management
- **@tanstack/react-query**: Server state management and data fetching
- **wouter**: Lightweight routing library for React

## Markdown & File Processing
- **marked**: Markdown parser and compiler
- **multer**: Middleware for handling file uploads

## Development & Build Tools
- **typescript**: Type checking and compilation
- **@vitejs/plugin-react**: Vite plugin for React support
- **postcss**: CSS post-processing tool
- **autoprefixer**: PostCSS plugin for vendor prefixes