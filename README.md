# Pokédex Web (Modern React 19 + TypeScript) 🚀

A modern, high-performance Pokédex application built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Features a premium glassmorphism UI, server-side data fetching patterns (simulated), and a fully responsive design.

## Features ✨

- **Modern Tech Stack**: React 19 (Hooks), TypeScript (Strict), Vite 6.
- **Premium UI**: Glassmorphism design system, dark mode based on Slate-950, and micro-interactions.
- **Responsive Layout**: "Desktop App" feel on large screens (no scroll) and fluid scrolling on mobile.
- **Performance**: Optimized rendering with memoization and skeleton loading states.
- **Testing**: Unit and Integration tests with Vitest and React Testing Library.

## Tech Stack 🛠️

- **Framework**: React 19
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Lucide React (Icons)
- **Testing**: Vitest + Testing Library
- **API**: PokéAPI

## Getting Started 🏁

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd poke-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   Copy `.env.example` to `.env` (or create one):
   ```env
   VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2/pokemon/
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

### Running Tests

Execute the test suite:
```bash
npm test
```

## Project Structure 📂

```
src/
├── components/       # UI Components (Navbar, PokemonCard, Modal, etc.)
├── helper/           # Utility functions (type colors, formatting)
├── services/         # API integration layer
├── types/            # TypeScript interfaces/types
├── test/             # Test setup configuration
├── App.tsx           # Main application logic & layout
└── main.tsx          # Application entry point
```

## License 📄

MIT
