# Follow-X Frontend

This is the React.js frontend for the Follow-X application, which displays real-time information about Elon Musk and Tesla from various sources.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The frontend will run at http://localhost:3000 and will automatically connect to the backend at http://localhost:5000.

## Project Structure

```
frontend/
├── public/               # Static files
├── src/                  # Source code
│   ├── components/       # Reusable UI components
│   │   ├── Header.js     # Application header
│   │   ├── Footer.js     # Application footer
│   │   ├── NewsCard.js   # News article card
│   │   ├── TweetCard.js  # Tweet card
│   │   ├── YouTubeCard.js # YouTube video card
│   │   ├── RedditCard.js # Reddit post card
│   │   ├── InsightCard.js # AI insight card
│   │   └── Loading.js    # Loading indicator
│   │
│   ├── pages/            # Page components
│   │   ├── Dashboard.js  # Main dashboard
│   │   ├── NewsPage.js   # News page
│   │   ├── TweetsPage.js # Tweets page
│   │   ├── YouTubePage.js # YouTube videos page
│   │   ├── RedditPage.js # Reddit posts page
│   │   ├── InsightsPage.js # AI insights page
│   │   └── PageTemplate.js # Template for content pages
│   │
│   ├── api.js            # API communication service
│   ├── App.js            # Main application component
│   ├── index.js          # Application entry point
│   └── index.css         # Global styles
│
└── package.json          # Dependencies and scripts
```

## Features

- Dashboard overview of all content types
- Dedicated pages for each content type:
  - News
  - Tweets
  - YouTube videos
  - Reddit posts
  - AI insights
- Light and dark mode themes
- Responsive design for all device sizes
- Real-time data fetching from backend API
- Filtering capabilities for each content type

## Development

- The application uses Material UI for the component library
- Content is fetched from the backend API using Axios
- React Router is used for navigation between pages
- Date formatting is handled with date-fns

## Backend API

The frontend communicates with the backend through the following endpoints:

- `GET /api/news` - News articles
- `GET /api/tweets` - Tweets
- `GET /api/youtube` - YouTube videos
- `GET /api/reddit` - Reddit posts
- `GET /api/insights` - AI-generated insights
- `GET /api/all` - All data types at once

## Building for Production

To create a production build, run:

```bash
npm run build
```

This will create a `build` directory with the optimized and minified production build of the application.

## Deployment

After building for production, you can serve the static files from the `build` directory using any web server.

For example, to quickly test the production build locally:

```bash
npx serve -s build
``` 