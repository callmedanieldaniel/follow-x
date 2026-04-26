import os
import json
from datetime import datetime
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Import data collectors
from collectors.news import get_news
from collectors.twitter import get_tweets
from collectors.youtube import get_youtube_videos
from collectors.reddit import get_reddit_posts
from collectors.llm import get_llm_insights

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Cache directory
DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')
os.makedirs(DATA_DIR, exist_ok=True)

def save_data(data, filename):
    """Save data to a JSON file with timestamp."""
    filepath = os.path.join(DATA_DIR, filename)
    data['last_updated'] = datetime.now().isoformat()
    with open(filepath, 'w') as f:
        json.dump(data, f, indent=4)

def load_data(filename):
    """Load data from a JSON file."""
    filepath = os.path.join(DATA_DIR, filename)
    if os.path.exists(filepath):
        with open(filepath, 'r') as f:
            return json.load(f)
    return None

@app.route('/api/news', methods=['GET'])
def api_news():
    """Get news about Elon Musk and Tesla."""
    cache_file = 'news.json'
    cached_data = load_data(cache_file)
    
    # If cached data exists and is less than 1 hour old, return it
    if cached_data and 'last_updated' in cached_data:
        last_updated = datetime.fromisoformat(cached_data['last_updated'])
        if (datetime.now() - last_updated).total_seconds() < 3600:  # 1 hour
            return jsonify(cached_data)
    
    # Otherwise, fetch new data
    data = {'items': get_news()}
    save_data(data, cache_file)
    return jsonify(data)

@app.route('/api/tweets', methods=['GET'])
def api_tweets():
    """Get tweets about Elon Musk and Tesla."""
    cache_file = 'tweets.json'
    cached_data = load_data(cache_file)
    
    if cached_data and 'last_updated' in cached_data:
        last_updated = datetime.fromisoformat(cached_data['last_updated'])
        if (datetime.now() - last_updated).total_seconds() < 1800:  # 30 minutes
            return jsonify(cached_data)
    
    data = {'items': get_tweets()}
    save_data(data, cache_file)
    return jsonify(data)

@app.route('/api/youtube', methods=['GET'])
def api_youtube():
    """Get YouTube videos about Elon Musk and Tesla."""
    cache_file = 'youtube.json'
    cached_data = load_data(cache_file)
    
    if cached_data and 'last_updated' in cached_data:
        last_updated = datetime.fromisoformat(cached_data['last_updated'])
        if (datetime.now() - last_updated).total_seconds() < 7200:  # 2 hours
            return jsonify(cached_data)
    
    data = {'items': get_youtube_videos()}
    save_data(data, cache_file)
    return jsonify(data)

@app.route('/api/reddit', methods=['GET'])
def api_reddit():
    """Get Reddit posts about Elon Musk and Tesla."""
    cache_file = 'reddit.json'
    cached_data = load_data(cache_file)
    
    if cached_data and 'last_updated' in cached_data:
        last_updated = datetime.fromisoformat(cached_data['last_updated'])
        if (datetime.now() - last_updated).total_seconds() < 3600:  # 1 hour
            return jsonify(cached_data)
    
    data = {'items': get_reddit_posts()}
    save_data(data, cache_file)
    return jsonify(data)

@app.route('/api/insights', methods=['GET'])
def api_insights():
    """Get LLM-generated insights about Elon Musk and Tesla."""
    cache_file = 'insights.json'
    cached_data = load_data(cache_file)
    
    if cached_data and 'last_updated' in cached_data:
        last_updated = datetime.fromisoformat(cached_data['last_updated'])
        if (datetime.now() - last_updated).total_seconds() < 14400:  # 4 hours
            return jsonify(cached_data)
    
    data = {'items': get_llm_insights()}
    save_data(data, cache_file)
    return jsonify(data)

@app.route('/api/all', methods=['GET'])
def api_all():
    """Get all data at once."""
    def get_or_create_data(filename, fetcher):
        cached_data = load_data(filename)
        if cached_data:
            return cached_data

        data = {'items': fetcher()}
        save_data(data, filename)
        return data

    return jsonify({
        'news': get_or_create_data('news.json', get_news),
        'tweets': get_or_create_data('tweets.json', get_tweets),
        'youtube': get_or_create_data('youtube.json', get_youtube_videos),
        'reddit': get_or_create_data('reddit.json', get_reddit_posts),
        'insights': get_or_create_data('insights.json', get_llm_insights)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000) 