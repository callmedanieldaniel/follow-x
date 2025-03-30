import React, { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box, Button, Tabs, Tab } from '@mui/material';
import { fetchNews } from '../api';

// Components
import NewsCard from '../components/NewsCard';
import Loading from '../components/Loading';

function NewsPage() {
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const data = await fetchNews();
        setNews(data);
        setError(null);
      } catch (err) {
        setError('Failed to load news. Please try again later.');
        console.error('Error loading news:', err);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  const handleFilterChange = (event, newValue) => {
    setFilter(newValue);
  };

  const getFilteredNews = () => {
    if (!news || !news.items) return [];
    
    if (filter === 'all') return news.items;
    
    return news.items.filter(item => 
      filter === 'tesla' 
        ? item.category === 'Tesla' 
        : item.category === 'Elon Musk'
    );
  };

  // Render loading state
  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Latest News
          </Typography>
        </Box>
        <Loading message="Loading news articles..." />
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

  const filteredNews = getFilteredNews();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Latest News
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Recent news articles about Elon Musk and Tesla
        </Typography>
      </Box>

      {/* Filter Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs 
          value={filter} 
          onChange={handleFilterChange} 
          centered
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="All News" value="all" />
          <Tab label="Tesla News" value="tesla" />
          <Tab label="Elon Musk News" value="elon" />
        </Tabs>
      </Box>

      {/* News Grid */}
      {filteredNews.length > 0 ? (
        <Grid container spacing={3}>
          {filteredNews.map((article, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={article.url || index}>
              <NewsCard article={article} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="subtitle1">
            No news articles found for this filter.
          </Typography>
        </Box>
      )}

      {/* Last updated */}
      {news?.last_updated && (
        <Box sx={{ mt: 4, textAlign: 'right' }}>
          <Typography variant="caption" color="text.secondary">
            Last updated: {new Date(news.last_updated).toLocaleString()}
          </Typography>
        </Box>
      )}
    </Container>
  );
}

export default NewsPage; 