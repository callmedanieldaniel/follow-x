import React from 'react';
import { Card, CardContent, CardHeader, Avatar, Typography, Box, Chip, Link } from '@mui/material';
import { Twitter as TwitterIcon } from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';

function TweetCard({ tweet }) {
  // Format the date to "X time ago"
  const formattedDate = tweet.created_at 
    ? formatDistanceToNow(new Date(tweet.created_at), { addSuffix: true })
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
      <CardHeader
        avatar={
          <Avatar 
            src={tweet.profile_image} 
            alt={tweet.name}
            sx={{ bgcolor: 'primary.main' }}
          >
            {tweet.name ? tweet.name.charAt(0) : 'U'}
          </Avatar>
        }
        title={
          <Typography variant="subtitle2" component="span">
            {tweet.name}
          </Typography>
        }
        subheader={
          <Typography variant="caption" component="span">
            @{tweet.user} · {formattedDate}
          </Typography>
        }
      />
      
      <CardContent sx={{ flexGrow: 1, pt: 0 }}>
        <Typography 
          variant="body2" 
          sx={{
            mb: 2,
            maxHeight: '7.2em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 6,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {tweet.text}
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Chip 
            label={tweet.category} 
            size="small" 
            color={tweet.category === 'Tesla' ? 'primary' : 'secondary'}
            variant="outlined"
          />
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {tweet.retweet_count} RTs
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {tweet.favorite_count} Likes
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ mt: 2 }}>
          <Link
            href={tweet.url}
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
            <TwitterIcon fontSize="small" />
            View on Twitter
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
}

export default TweetCard; 