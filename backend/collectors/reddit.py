import os
import praw
from datetime import datetime, timedelta

def get_reddit_posts():
    """Fetch Reddit posts about Elon Musk and Tesla."""
    # Get Reddit API credentials from environment variables
    client_id = os.getenv('REDDIT_CLIENT_ID')
    client_secret = os.getenv('REDDIT_CLIENT_SECRET')
    user_agent = os.getenv('REDDIT_USER_AGENT')
    
    # If credentials are not available, return mock data
    if not all([client_id, client_secret, user_agent]):
        return get_mock_posts()
    
    try:
        # Create Reddit API client
        reddit = praw.Reddit(
            client_id=client_id,
            client_secret=client_secret,
            user_agent=user_agent
        )
        
        all_posts = []
        
        # Search for Elon Musk posts
        elon_posts = reddit.subreddit('all').search('Elon Musk', limit=50, sort='hot')
        for post in elon_posts:
            # Skip posts older than 7 days
            post_time = datetime.fromtimestamp(post.created_utc)
            if (datetime.now() - post_time).days > 7:
                continue
                
            all_posts.append({
                'id': post.id,
                'title': post.title,
                'subreddit': post.subreddit.display_name,
                'author': post.author.name if post.author else '[deleted]',
                'score': post.score,
                'num_comments': post.num_comments,
                'created_at': post_time.isoformat(),
                'url': f"https://www.reddit.com{post.permalink}",
                'selftext': post.selftext[:500] + '...' if len(post.selftext) > 500 else post.selftext,
                'category': 'Elon Musk'
            })
        
        # Search for Tesla posts
        tesla_posts = reddit.subreddit('all').search('Tesla', limit=50, sort='hot')
        for post in tesla_posts:
            # Skip posts older than 7 days
            post_time = datetime.fromtimestamp(post.created_utc)
            if (datetime.now() - post_time).days > 7:
                continue
                
            # Skip duplicate posts (based on ID)
            if any(p.get('id') == post.id for p in all_posts):
                continue
                
            all_posts.append({
                'id': post.id,
                'title': post.title,
                'subreddit': post.subreddit.display_name,
                'author': post.author.name if post.author else '[deleted]',
                'score': post.score,
                'num_comments': post.num_comments,
                'created_at': post_time.isoformat(),
                'url': f"https://www.reddit.com{post.permalink}",
                'selftext': post.selftext[:500] + '...' if len(post.selftext) > 500 else post.selftext,
                'category': 'Tesla'
            })
        
        # Sort by score (upvotes)
        all_posts.sort(key=lambda x: x.get('score', 0), reverse=True)
        
        return all_posts[:30]  # Return top 30 posts
    
    except Exception as e:
        print(f"Error fetching Reddit posts: {e}")
        return get_mock_posts()

def get_mock_posts():
    """Return mock Reddit posts when API is not available."""
    return [
        {
            'id': 'post1',
            'title': 'Elon Musk announces Tesla bot developments',
            'subreddit': 'technology',
            'author': 'tech_enthusiast',
            'score': 5200,
            'num_comments': 832,
            'created_at': (datetime.now() - timedelta(days=1)).isoformat(),
            'url': 'https://www.reddit.com/r/technology/comments/post1',
            'selftext': 'Tesla CEO Elon Musk revealed today that the Tesla Bot project is making significant progress...',
            'category': 'Elon Musk'
        },
        {
            'id': 'post2',
            'title': 'Tesla Q2 earnings exceed expectations',
            'subreddit': 'stocks',
            'author': 'investor123',
            'score': 3800,
            'num_comments': 645,
            'created_at': (datetime.now() - timedelta(days=2)).isoformat(),
            'url': 'https://www.reddit.com/r/stocks/comments/post2',
            'selftext': 'Tesla has reported its Q2 earnings, beating Wall Street expectations by a significant margin...',
            'category': 'Tesla'
        },
        {
            'id': 'post3',
            'title': 'SpaceX and NASA partnership expands: Musk shares details',
            'subreddit': 'space',
            'author': 'space_fan',
            'score': 4500,
            'num_comments': 721,
            'created_at': (datetime.now() - timedelta(days=3)).isoformat(),
            'url': 'https://www.reddit.com/r/space/comments/post3',
            'selftext': 'Elon Musk and NASA officials announced an expanded partnership today that will see SpaceX playing a larger role in upcoming missions...',
            'category': 'Elon Musk'
        }
    ] 