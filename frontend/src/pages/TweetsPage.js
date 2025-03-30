import React, { useState, useEffect } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import { fetchTweets } from '../api';
import TweetCard from '../components/TweetCard';
import PageTemplate from './PageTemplate';

function TweetsPage() {
  const [tweets, setTweets] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadTweets = async () => {
      try {
        setLoading(true);
        const data = await fetchTweets();
        setTweets(data);
        setError(null);
      } catch (err) {
        setError('Failed to load tweets. Please try again later.');
        console.error('Error loading tweets:', err);
      } finally {
        setLoading(false);
      }
    };

    loadTweets();
  }, []);

  const handleFilterChange = (event, newValue) => {
    setFilter(newValue);
  };

  const getFilteredTweets = () => {
    if (!tweets || !tweets.items) return [];
    
    if (filter === 'all') return tweets.items;
    
    return tweets.items.filter(item => 
      filter === 'tesla' 
        ? item.category === 'Tesla' 
        : item.category === 'Elon Musk'
    );
  };

  // Filter controls renderer
  const renderFilters = () => (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
      <Tabs 
        value={filter} 
        onChange={handleFilterChange} 
        centered
        indicatorColor="primary"
        textColor="primary"
      >
        <Tab label="All Tweets" value="all" />
        <Tab label="Tesla Tweets" value="tesla" />
        <Tab label="Elon Musk Tweets" value="elon" />
      </Tabs>
    </Box>
  );

  return (
    <PageTemplate
      title="Popular Tweets"
      subtitle="Recent and popular tweets about Elon Musk and Tesla"
      loadingMessage="Loading tweets..."
      errorMessage={error}
      items={getFilteredTweets()}
      loading={loading}
      error={error}
      ItemComponent={TweetCard}
      lastUpdated={tweets?.last_updated}
      renderFilters={renderFilters}
      emptyMessage="No tweets found for this filter"
      gridItemProps={{ xs: 12, sm: 6, md: 4 }}
    />
  );
}

export default TweetsPage; 