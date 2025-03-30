import React from 'react';
import { Card, CardContent, CardMedia, Typography, Link, Box, Chip } from '@mui/material';
import { formatDistanceToNow } from 'date-fns';

function NewsCard({ article }) {
  // Fallback image if none is provided
  const fallbackImage = 'https://placehold.co/600x400?text=News';
  
  // Format the date to "X time ago"
  const formattedDate = article.published_at 
    ? formatDistanceToNow(new Date(article.published_at), { addSuffix: true })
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
      <CardMedia
        component="img"
        height="140"
        image={article.image_url || fallbackImage}
        alt={article.title}
        onError={(e) => {
          e.target.src = fallbackImage;
        }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {article.source}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {formattedDate}
          </Typography>
        </Box>

        <Link 
          href={article.url} 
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
            {article.title}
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
          {article.description}
        </Typography>

        <Chip 
          label={article.category} 
          size="small" 
          color={article.category === 'Tesla' ? 'primary' : 'secondary'}
          variant="outlined"
        />
      </CardContent>
    </Card>
  );
}

export default NewsCard; 