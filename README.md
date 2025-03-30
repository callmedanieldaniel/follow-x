# Follow-X: Elon Musk & Tesla Tracker

A real-time dashboard application that tracks and displays the latest information about Elon Musk and Tesla. This application collects data from various sources including news sites, Twitter, YouTube, Reddit, and generates AI-powered insights.

## Project Overview

The application consists of two main parts:
- **Backend**: Python-based Flask API that collects and serves data
- **Frontend**: React.js application that displays the data in a user-friendly dashboard

## Setup Instructions

### Prerequisites
- Python 3.7+ for the backend
- Node.js and npm for the frontend
- API keys for various services (optional, falls back to mock data)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a Python virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
   - On Windows:
   ```bash
   venv\Scripts\activate
   ```
   - On macOS/Linux:
   ```bash
   source venv/bin/activate
   ```

4. Install backend dependencies:
```bash
pip install -r requirements.txt
```

5. Set up environment variables:
   - Copy the `.env.example` file to create a new `.env` file:
   ```bash
   cp .env.example .env
   ```
   - Edit the `.env` file and add your API keys (see "Getting API Keys" section below)

6. Start the backend server:
```bash
python app.py
```

The backend server will run at http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run at http://localhost:3000 and will automatically connect to the backend.

## Getting API Keys (Optional)

The application works with mock data by default, but for real-time information, you'll need to obtain API keys for the various services:

### Twitter API
1. Create a developer account at [Twitter Developer Portal](https://developer.twitter.com/)
2. Create a new app/project to get your API keys
3. Add the following to your `.env` file:
   ```
   TWITTER_API_KEY=your_twitter_api_key
   TWITTER_API_SECRET=your_twitter_api_secret
   TWITTER_ACCESS_TOKEN=your_twitter_access_token
   TWITTER_ACCESS_SECRET=your_twitter_access_secret
   ```

### Reddit API
1. Create a Reddit account and go to [Reddit App Preferences](https://www.reddit.com/prefs/apps)
2. Create a new app to get your client ID and client secret
3. Add the following to your `.env` file:
   ```
   REDDIT_CLIENT_ID=your_reddit_client_id
   REDDIT_CLIENT_SECRET=your_reddit_client_secret
   REDDIT_USER_AGENT=your_app_name/1.0
   ```

### YouTube API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project and enable the YouTube Data API v3
3. Create an API key and add it to your `.env` file:
   ```
   YOUTUBE_API_KEY=your_youtube_api_key
   ```

### OpenAI API (for AI insights)
1. Create an account at [OpenAI](https://platform.openai.com/)
2. Get your API key from the dashboard
3. Add it to your `.env` file:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```

### News API
1. Create an account at [NewsAPI.org](https://newsapi.org/)
2. Get your API key
3. Add it to your `.env` file:
   ```
   NEWS_API_KEY=your_news_api_key
   ```

## Running the Complete Application

1. Start the backend server (from the backend directory):
```bash
python app.py
```

2. In a separate terminal, start the frontend development server (from the frontend directory):
```bash
npm start
```

3. Open your browser and navigate to http://localhost:3000

## Features

- **Dashboard**: Overview of all data sources in one place
- **News**: Latest news articles about Elon Musk and Tesla
- **Tweets**: Popular tweets related to Elon Musk and Tesla
- **YouTube**: Recent videos about Elon Musk and Tesla
- **Reddit**: Popular posts from Reddit about Elon Musk and Tesla
- **Insights**: AI-generated analysis and insights about Elon Musk and Tesla
- **Dark/Light Mode**: Toggle between dark and light theme

## Troubleshooting

- If you encounter CORS issues, ensure both backend and frontend are running and the proxy is correctly set to http://localhost:5000 in the frontend's package.json.
- If API data isn't loading, check your API keys in the `.env` file.
- If you don't have API keys, the application will automatically use mock data for demonstration purposes.

## Project Structure

```
follow-x/
├── backend/              # Python Flask backend
│   ├── collectors/       # Data collection modules
│   ├── data/             # Cached data storage
│   ├── .env              # Environment variables (create this)
│   ├── .env.example      # Example environment variables
│   ├── app.py            # Main backend application
│   └── requirements.txt  # Python dependencies
│
└── frontend/             # React.js frontend
    ├── public/           # Static files
    ├── src/              # Source code
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── App.js        # Main React application
    │   └── api.js        # API communication service
    └── package.json      # Node.js dependencies
``` 