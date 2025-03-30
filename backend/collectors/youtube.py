import os
from datetime import datetime, timedelta
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

def get_youtube_videos():
    """Fetch YouTube videos about Elon Musk and Tesla."""
    youtube_api_key = os.getenv('YOUTUBE_API_KEY')
    
    # If no API key is available, return mock data
    if not youtube_api_key:
        return get_mock_videos()
    
    try:
        # Create YouTube API client
        youtube = build('youtube', 'v3', developerKey=youtube_api_key)
        
        # Search for Elon Musk videos
        elon_request = youtube.search().list(
            part='snippet',
            q='Elon Musk',
            type='video',
            order='relevance',
            maxResults=25,
            publishedAfter=(datetime.now() - timedelta(days=30)).isoformat() + 'Z'
        )
        elon_response = elon_request.execute()
        
        # Search for Tesla videos
        tesla_request = youtube.search().list(
            part='snippet',
            q='Tesla',
            type='video',
            order='relevance',
            maxResults=25,
            publishedAfter=(datetime.now() - timedelta(days=30)).isoformat() + 'Z'
        )
        tesla_response = tesla_request.execute()
        
        all_videos = []
        video_ids = set()
        
        # Process Elon Musk videos
        for item in elon_response.get('items', []):
            video_id = item['id']['videoId']
            
            # Skip duplicates
            if video_id in video_ids:
                continue
                
            video_ids.add(video_id)
            all_videos.append({
                'id': video_id,
                'title': item['snippet']['title'],
                'description': item['snippet']['description'],
                'channel': item['snippet']['channelTitle'],
                'published_at': item['snippet']['publishedAt'],
                'thumbnail': item['snippet']['thumbnails']['high']['url'],
                'category': 'Elon Musk',
                'url': f"https://www.youtube.com/watch?v={video_id}"
            })
        
        # Process Tesla videos
        for item in tesla_response.get('items', []):
            video_id = item['id']['videoId']
            
            # Skip duplicates
            if video_id in video_ids:
                continue
                
            video_ids.add(video_id)
            all_videos.append({
                'id': video_id,
                'title': item['snippet']['title'],
                'description': item['snippet']['description'],
                'channel': item['snippet']['channelTitle'],
                'published_at': item['snippet']['publishedAt'],
                'thumbnail': item['snippet']['thumbnails']['high']['url'],
                'category': 'Tesla',
                'url': f"https://www.youtube.com/watch?v={video_id}"
            })
        
        # Try to get video statistics (views, likes) for each video
        if all_videos:
            video_ids_str = ','.join([v['id'] for v in all_videos])
            stats_request = youtube.videos().list(
                part='statistics',
                id=video_ids_str
            )
            stats_response = stats_request.execute()
            
            # Create a mapping of video ID to statistics
            stats_map = {item['id']: item['statistics'] for item in stats_response.get('items', [])}
            
            # Add statistics to videos
            for video in all_videos:
                if video['id'] in stats_map:
                    video['view_count'] = int(stats_map[video['id']].get('viewCount', 0))
                    video['like_count'] = int(stats_map[video['id']].get('likeCount', 0))
                else:
                    video['view_count'] = 0
                    video['like_count'] = 0
            
            # Sort videos by view count
            all_videos.sort(key=lambda x: x.get('view_count', 0), reverse=True)
        
        return all_videos[:30]  # Return top 30 videos
    
    except HttpError as e:
        print(f"YouTube API error: {e}")
        return get_mock_videos()
    except Exception as e:
        print(f"Error fetching YouTube videos: {e}")
        return get_mock_videos()

def get_mock_videos():
    """Return mock YouTube videos when API is not available."""
    return [
        {
            'id': 'video1',
            'title': 'Elon Musk Reveals New Tesla Features',
            'description': 'Tesla CEO Elon Musk demonstrates the latest features coming to Tesla vehicles.',
            'channel': 'Tesla Official',
            'published_at': (datetime.now() - timedelta(days=3)).isoformat(),
            'thumbnail': 'https://placehold.co/480x360?text=Tesla+Features',
            'category': 'Tesla',
            'url': 'https://www.youtube.com/watch?v=video1',
            'view_count': 1500000,
            'like_count': 75000
        },
        {
            'id': 'video2',
            'title': 'SpaceX Starship Launch - Full Coverage',
            'description': 'Watch the complete coverage of the latest SpaceX Starship test flight.',
            'channel': 'SpaceX',
            'published_at': (datetime.now() - timedelta(days=5)).isoformat(),
            'thumbnail': 'https://placehold.co/480x360?text=SpaceX+Launch',
            'category': 'Elon Musk',
            'url': 'https://www.youtube.com/watch?v=video2',
            'view_count': 2200000,
            'like_count': 110000
        },
        {
            'id': 'video3',
            'title': 'Tesla Model S Plaid vs Porsche Taycan - Drag Race',
            'description': 'Watch the Tesla Model S Plaid take on the Porsche Taycan in this ultimate EV drag race.',
            'channel': 'EV Racing Channel',
            'published_at': (datetime.now() - timedelta(days=7)).isoformat(),
            'thumbnail': 'https://placehold.co/480x360?text=Tesla+Race',
            'category': 'Tesla',
            'url': 'https://www.youtube.com/watch?v=video3',
            'view_count': 1800000,
            'like_count': 95000
        }
    ] 