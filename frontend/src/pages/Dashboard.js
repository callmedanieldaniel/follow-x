import React, { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box, Divider, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { fetchAllData } from '../api';

// Components
import NewsCard from '../components/NewsCard';
import TweetCard from '../components/TweetCard';
import YouTubeCard from '../components/YouTubeCard';
import RedditCard from '../components/RedditCard';
import InsightCard from '../components/InsightCard';
import Loading from '../components/Loading';

function Dashboard() {
  const [allData, setAllData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchAllData();
        setAllData(data);
        setError(null);
      } catch (err) {
        setError('Failed to load data. Please try again later.');
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Helper function to render section header with "View More" link
  const renderSectionHeader = (title, path) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
      <Typography variant="h5" component="h2" fontWeight="bold">
        {title}
      </Typography>
      <Button component={Link} to={path} variant="outlined" size="small">
        View More
      </Button>
    </Box>
  );

  // Render loading state
  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Elon Musk & Tesla Dashboard
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" paragraph>
            Tracking the latest information about Elon Musk and Tesla from various sources
          </Typography>
        </Box>
        <Loading message="Loading dashboard data..." />
      </Container>
    );
  }

  // Render error state
  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Oops! Something went wrong.
          </Typography>
          <Typography variant="subtitle1" color="error" paragraph>
            {error}
          </Typography>
          <Button 
            variant="contained" 
            onClick={() => window.location.reload()}
            sx={{ mt: 2 }}
          >
            Try Again
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Elon Musk & Tesla Dashboard
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Tracking the latest information about Elon Musk and Tesla from various sources
        </Typography>
      </Box>

      {/* AI Insights Section */}
      <Box sx={{ mb: 6 }}>
        {renderSectionHeader('AI Insights', '/insights')}
        <Grid container spacing={3}>
          {allData?.insights?.items?.slice(0, 2).map((insight) => (
            <Grid item xs={12} md={6} key={insight.id}>
              <InsightCard insight={insight} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* News Section */}
      <Box sx={{ mb: 6 }}>
        {renderSectionHeader('Latest News', '/news')}
        <Grid container spacing={3}>
          {allData?.news?.items?.slice(0, 4).map((article) => (
            <Grid item xs={12} sm={6} md={3} key={article.url}>
              <NewsCard article={article} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />
      
      {/* Twitter Section */}
      <Box sx={{ mb: 6 }}>
        {renderSectionHeader('Popular Tweets', '/tweets')}
        <Grid container spacing={3}>
          {allData?.tweets?.items?.slice(0, 3).map((tweet) => (
            <Grid item xs={12} sm={6} md={4} key={tweet.id}>
              <TweetCard tweet={tweet} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />
      
      {/* YouTube Section */}
      <Box sx={{ mb: 6 }}>
        {renderSectionHeader('YouTube Videos', '/youtube')}
        <Grid container spacing={3}>
          {allData?.youtube?.items?.slice(0, 3).map((video) => (
            <Grid item xs={12} sm={6} md={4} key={video.id}>
              <YouTubeCard video={video} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />
      
      {/* Reddit Section */}
      <Box sx={{ mb: 6 }}>
        {renderSectionHeader('Reddit Posts', '/reddit')}
        <Grid container spacing={3}>
          {allData?.reddit?.items?.slice(0, 3).map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <RedditCard post={post} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}

export default Dashboard; 