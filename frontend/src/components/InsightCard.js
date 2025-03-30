import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Avatar } from '@mui/material';
import { Psychology as PsychologyIcon } from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';

function InsightCard({ insight }) {
  // Format the date to "X time ago"
  const formattedDate = insight.created_at 
    ? formatDistanceToNow(new Date(insight.created_at), { addSuffix: true })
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
              bgcolor: 'primary.main', 
              mr: 1
            }}
          >
            <PsychologyIcon />
          </Avatar>
          
          <Box>
            <Typography variant="subtitle1" component="div">
              AI Insight
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {insight.source} • {formattedDate}
            </Typography>
          </Box>
        </Box>

        <Typography 
          variant="h6" 
          component="h2" 
          gutterBottom 
          sx={{ 
            fontWeight: 'bold',
            mb: 2
          }}
        >
          {insight.title}
        </Typography>

        <Typography 
          variant="body2"
          sx={{
            whiteSpace: 'pre-line',
            mb: 2
          }}
        >
          {insight.content}
        </Typography>
        
        <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
          <Chip 
            icon={<PsychologyIcon />}
            label="AI-Generated Analysis" 
            size="small" 
            color="primary"
            variant="outlined"
          />
        </Box>
      </CardContent>
    </Card>
  );
}

export default InsightCard; 