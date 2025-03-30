import os
import requests
from datetime import datetime, timedelta

def get_news():
    """Fetch news about Elon Musk and Tesla."""
    news_api_key = os.getenv('NEWS_API_KEY')
    
    # If no API key is available, return mock data
    if not news_api_key:
        return get_mock_news()
    
    # Calculate date for last 7 days
    end_date = datetime.now()
    start_date = end_date - timedelta(days=7)
    
    # Format dates for API
    from_date = start_date.strftime('%Y-%m-%d')
    to_date = end_date.strftime('%Y-%m-%d')
    
    # Search for Elon Musk news
    elon_url = f"https://newsapi.org/v2/everything?q=Elon+Musk&from={from_date}&to={to_date}&sortBy=publishedAt&apiKey={news_api_key}"
    
    # Search for Tesla news
    tesla_url = f"https://newsapi.org/v2/everything?q=Tesla&from={from_date}&to={to_date}&sortBy=publishedAt&apiKey={news_api_key}"
    
    try:
        elon_response = requests.get(elon_url).json()
        tesla_response = requests.get(tesla_url).json()
        
        all_articles = []
        
        # Process Elon Musk articles
        if elon_response.get('status') == 'ok':
            for article in elon_response.get('articles', []):
                all_articles.append({
                    'title': article.get('title'),
                    'source': article.get('source', {}).get('name'),
                    'url': article.get('url'),
                    'published_at': article.get('publishedAt'),
                    'description': article.get('description'),
                    'category': 'Elon Musk',
                    'image_url': article.get('urlToImage')
                })
        
        # Process Tesla articles
        if tesla_response.get('status') == 'ok':
            for article in tesla_response.get('articles', []):
                # Skip duplicate articles
                if not any(a.get('url') == article.get('url') for a in all_articles):
                    all_articles.append({
                        'title': article.get('title'),
                        'source': article.get('source', {}).get('name'),
                        'url': article.get('url'),
                        'published_at': article.get('publishedAt'),
                        'description': article.get('description'),
                        'category': 'Tesla',
                        'image_url': article.get('urlToImage')
                    })
        
        # Sort by publication date
        all_articles.sort(key=lambda x: x.get('published_at', ''), reverse=True)
        
        return all_articles[:30]  # Return top 30 articles
    
    except Exception as e:
        print(f"Error fetching news: {e}")
        return get_mock_news()

def get_mock_news():
    """Return mock news data when API is not available."""
    return [
        {
            'title': 'Elon Musk announces new Tesla features',
            'source': 'Tech News',
            'url': 'https://example.com/tesla-news',
            'published_at': datetime.now().isoformat(),
            'description': 'Tesla CEO Elon Musk revealed exciting new features coming to Tesla vehicles.',
            'category': 'Tesla',
            'image_url': 'https://placehold.co/600x400?text=Tesla+News'
        },
        {
            'title': 'SpaceX completes successful launch',
            'source': 'Space Daily',
            'url': 'https://example.com/spacex-launch',
            'published_at': (datetime.now() - timedelta(days=1)).isoformat(),
            'description': 'SpaceX, led by Elon Musk, completed another successful rocket launch yesterday.',
            'category': 'Elon Musk',
            'image_url': 'https://placehold.co/600x400?text=SpaceX+Launch'
        },
        {
            'title': 'Tesla stock surges after earnings report',
            'source': 'Financial Times',
            'url': 'https://example.com/tesla-stock',
            'published_at': (datetime.now() - timedelta(days=2)).isoformat(),
            'description': 'Tesla stock rose sharply after the company reported better-than-expected earnings.',
            'category': 'Tesla',
            'image_url': 'https://placehold.co/600x400?text=Tesla+Stock'
        }
    ] 