import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Link, Avatar } from '@mui/material';
import { Reddit as RedditIcon } from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';

function RedditCard({ post }) {
  // Format the date to "X time ago"
  const formattedDate = post.created_at 
    ? formatDistanceToNow(new Date(post.created_at), { addSuffix: true })
    : 'Recently';

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: (theme) => theme.shadows[4],
        }
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{ 
              width: 24, 
              height: 24, 
              bgcolor: 'orangered', 
              fontSize: '0.75rem',
              mr: 1
            }}
          >
            r/
          </Avatar>
          <Typography variant="caption" color="text.secondary">
            r/{post.subreddit} • Posted by u/{post.author} • {formattedDate}
          </Typography>
        </Box>

        <Link 
          href={post.url} 
          target="_blank" 
          rel="noopener noreferrer"
          underline="none"
          color="inherit"
        >
          <Typography 
            variant="subtitle1" 
            component="h2" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              lineHeight: 1.2,
              mb: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {post.title}
          </Typography>
        </Link>

        {post.selftext && (
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{
              mb: 2,
              height: '7.2em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 6,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {post.selftext}
          </Typography>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
          <Chip 
            label={post.category} 
            size="small" 
            color={post.category === 'Tesla' ? 'primary' : 'secondary'}
            variant="outlined"
          />
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {post.score} Points
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {post.num_comments} Comments
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ mt: 2 }}>
          <Link
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: 0.5,
              color: 'text.secondary',
              fontSize: '0.75rem',
              '&:hover': {
                color: 'primary.main',
              }
            }}
          >
            <RedditIcon fontSize="small" />
            View on Reddit
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
}

export default RedditCard; 