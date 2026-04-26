# Smart Insurance Claim Recommender

A modern React + Vite + Tailwind CSS frontend application for intelligent insurance claim recommendations.

## Features

- 🎯 AI-powered insurance recommendations
- 📊 Analytics dashboard with charts
- 📝 Claim form with comprehensive data collection
- 🎨 Modern, responsive UI design
- ⚡ Fast development with Vite
- 🎭 Beautiful animations and transitions

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Recharts** - Chart library for analytics

## Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## Project Structure

```
Frontend/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ClaimForm.jsx
│   │   ├── RecommendationCard.jsx
│   │   ├── DashboardChart.jsx
│   │   └── Loader.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Recommendations.jsx
│   │   ├── Dashboard.jsx
│   │   └── ClaimFormPage.jsx
│   ├── utils/           # Utility functions
│   │   └── api.js       # API calls (mock data)
│   ├── assets/          # Static assets
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Routes

- `/` - Home page
- `/claim-form` - Claim form page
- `/recommendations` - Recommendations page
- `/dashboard` - Analytics dashboard
- `/about` - About page

## Mock Data

The application currently uses mock data for recommendations and dashboard analytics. Replace the functions in `src/utils/api.js` with actual API calls when the backend is ready.

## Customization

- Tailwind configuration: `tailwind.config.js`
- Global styles: `src/index.css`
- Color scheme: Modify primary colors in `tailwind.config.js`

## License

MIT

