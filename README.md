# Orchid Garden Blooms

A React + Vite + TypeScript application for Orchid Garden Nepal with a Strapi CMS backend.

## Project Structure

This project is a monorepo containing:
- **Frontend**: A modern web application built with React, Vite, TypeScript, Tailwind CSS, and shadcn-ui. It sits at the root of the repository.
- **CMS**: A Strapi v5 headless CMS located in the `cms/` directory, used to manage blog posts, news, and testimonials.

## Technologies Used

- **Frontend**: Vite, TypeScript, React, shadcn-ui, Tailwind CSS
- **Backend**: Strapi v5, SQLite (development)

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## Getting Started

### 1. Setup the CMS (Backend)

The Strapi CMS serves as the content backend for the application.

```bash
# Navigate to the CMS directory
cd cms

# Install dependencies
npm install

# Start the development server
npm run develop
```
The CMS will be accessible at `http://localhost:1337`. You can create an admin user on your first visit.

**Note on `testimonials.csv`:**
The file `testimonials.csv` located in the root directory is used by Strapi during the initial bootstrap to seed the database with legacy testimonials. **Do not delete this file** as it's required for the initial setup.

### 2. Setup the Frontend

In a new terminal window, start the React frontend application:

```bash
# From the root directory
# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend application will be accessible at `http://localhost:8080` (or another port if 8080 is in use, check the terminal output).

## Scripts

### Root (Frontend)
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the app for production.
- `npm run lint`: Runs ESLint to catch code issues.
- `npm run preview`: Previews the built production app locally.

### CMS
- `npm run develop`: Starts Strapi in development mode with auto-reloading.
- `npm run start`: Starts Strapi in production mode.
- `npm run build`: Builds the Strapi admin panel.
