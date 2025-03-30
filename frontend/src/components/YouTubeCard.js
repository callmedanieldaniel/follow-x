import React from 'react';
import { Card, CardContent, CardMedia, Typography, Box, Chip, Link } from '@mui/material';
import { YouTube as YouTubeIcon } from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';

function YouTubeCard({ video }) {
  // Format the date to "X time ago"
  const formattedDate = video.published_at 
    ? formatDistanceToNow(new Date(video.published_at), { addSuffix: true })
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
      <Link 
        href={video.url} 
        target="_blank" 
        rel="noopener noreferrer"
        underline="none"
        color="inherit"
      >
        <CardMedia
          component="img"
          height="180"
          image={video.thumbnail}
          alt={video.title}
          sx={{ position: 'relative' }}
        />
      </Link>

      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {video.channel}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {formattedDate}
          </Typography>
        </Box>

        <Link 
          href={video.url} 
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
              height: '2.4em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {video.title}
          </Typography>
        </Link>

        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{
            mb: 2,
            height: '3.6em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {video.description}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Chip 
            label={video.category} 
            size="small" 
            color={video.category === 'Tesla' ? 'primary' : 'secondary'}
            variant="outlined"
          />
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {video.view_count?.toLocaleString()} views
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {video.like_count?.toLocaleString()} likes
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ mt: 2 }}>
          <Link
            href={video.url}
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
            <YouTubeIcon fontSize="small" />
            Watch on YouTube
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
}

export default YouTubeCard; 