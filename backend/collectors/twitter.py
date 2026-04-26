import os
import tweepy
from datetime import datetime, timedelta

def get_tweets():
    """Fetch tweets about Elon Musk and Tesla."""
    # Get Twitter API credentials from environment variables
    api_key = os.getenv('TWITTER_API_KEY')
    api_secret = os.getenv('TWITTER_API_SECRET')
    access_token = os.getenv('TWITTER_ACCESS_TOKEN')
    access_secret = os.getenv('TWITTER_ACCESS_SECRET')
    
    # If credentials are not available, return mock data
    if not all([api_key, api_secret, access_token, access_secret]):
        return get_mock_tweets()
    
    try:
        # Authenticate to Twitter
        auth = tweepy.OAuth1UserHandler(api_key, api_secret, access_token, access_secret)
        api = tweepy.API(auth)
        
        # Search for tweets about Elon Musk and Tesla
        elon_tweets = api.search_tweets(q="Elon Musk", count=50, tweet_mode="extended", result_type="popular")
        tesla_tweets = api.search_tweets(q="Tesla", count=50, tweet_mode="extended", result_type="popular")
        
        all_tweets = []
        
        # Process Elon Musk tweets
        for tweet in elon_tweets:
            all_tweets.append({
                'id': tweet.id_str,
                'text': tweet.full_text,
                'user': tweet.user.screen_name,
                'name': tweet.user.name,
                'profile_image': tweet.user.profile_image_url_https,
                'created_at': tweet.created_at.isoformat(),
                'retweet_count': tweet.retweet_count,
                'favorite_count': tweet.favorite_count,
                'category': 'Elon Musk',
                'url': f"https://twitter.com/{tweet.user.screen_name}/status/{tweet.id_str}"
            })
        
        # Process Tesla tweets
        for tweet in tesla_tweets:
            # Skip if tweet ID is already in the list
            if not any(t.get('id') == tweet.id_str for t in all_tweets):
                all_tweets.append({
                    'id': tweet.id_str,
                    'text': tweet.full_text,
                    'user': tweet.user.screen_name,
                    'name': tweet.user.name,
                    'profile_image': tweet.user.profile_image_url_https,
                    'created_at': tweet.created_at.isoformat(),
                    'retweet_count': tweet.retweet_count,
                    'favorite_count': tweet.favorite_count,
                    'category': 'Tesla',
                    'url': f"https://twitter.com/{tweet.user.screen_name}/status/{tweet.id_str}"
                })
        
        # Sort by popularity (retweets + likes)
        all_tweets.sort(key=lambda x: x.get('retweet_count', 0) + x.get('favorite_count', 0), reverse=True)
        
        return all_tweets[:30]  # Return top 30 tweets
    
    except Exception as e:
        print(f"Error fetching tweets: {e}")
        return get_mock_tweets()

def get_mock_tweets():
    """Return mock tweets when Twitter API is not available."""
    return [
        {
            'id': '1',
            'text': 'Just announced our new Tesla Model updates. Expect improved range and performance. #Tesla',
            'user': 'elonmusk',
            'name': 'Elon Musk',
            'profile_image': 'https://placehold.co/50x50?text=EM',
            'created_at': datetime.now().isoformat(),
            'retweet_count': 5000,
            'favorite_count': 25000,
            'category': 'Tesla',
            'url': 'https://twitter.com/elonmusk/status/1'
        },
        {
            'id': '2',
            'text': 'SpaceX Starship successfully completed its latest test flight. Exciting times ahead for space exploration!',
            'user': 'elonmusk',
            'name': 'Elon Musk',
            'profile_image': 'https://placehold.co/50x50?text=EM',
            'created_at': (datetime.now() - timedelta(days=1)).isoformat(),
            'retweet_count': 4500,
            'favorite_count': 22000,
            'category': 'Elon Musk',
            'url': 'https://twitter.com/elonmusk/status/2'
        },
        {
            'id': '3',
            'text': "Tesla's AI Day showed amazing progress in autonomous driving technology. The future is coming faster than you think.",
            'user': 'TeslaMotors',
            'name': 'Tesla',
            'profile_image': 'https://placehold.co/50x50?text=Tesla',
            'created_at': (datetime.now() - timedelta(days=2)).isoformat(),
            'retweet_count': 3000,
            'favorite_count': 18000,
            'category': 'Tesla',
            'url': 'https://twitter.com/TeslaMotors/status/3'
        }
    ] 