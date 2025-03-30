# Follow-X Backend

This is the backend for the Follow-X application, which tracks and displays the latest information about Elon Musk and Tesla.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
- On Windows:
```bash
venv\Scripts\activate
```
- On macOS/Linux:
```bash
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up your environment variables:
- Copy the `.env.example` file to `.env`
- Fill in your API keys and credentials

## API Keys

This application uses several external APIs:
- Twitter API (for tweets)
- Reddit API (for Reddit posts)
- YouTube API (for YouTube videos)
- OpenAI API (for LLM insights)
- NewsAPI (for news articles)

If you don't have these API keys, the application will fall back to using mock data.

## Running the Server

Start the Flask server with:
```bash
python app.py
```

The server will be available at http://localhost:5000

## API Endpoints

- `GET /api/news` - Get news articles about Elon Musk and Tesla
- `GET /api/tweets` - Get tweets about Elon Musk and Tesla
- `GET /api/youtube` - Get YouTube videos about Elon Musk and Tesla
- `GET /api/reddit` - Get Reddit posts about Elon Musk and Tesla
- `GET /api/insights` - Get AI-generated insights about Elon Musk and Tesla
- `GET /api/all` - Get all data types at once

All endpoints return data in JSON format. 