import React, { useState, useEffect } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import { fetchRedditPosts } from '../api';
import RedditCard from '../components/RedditCard';
import PageTemplate from './PageTemplate';

function RedditPage() {
  const [posts, setPosts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const data = await fetchRedditPosts();
        setPosts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load Reddit posts. Please try again later.');
        console.error('Error loading Reddit posts:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const getFilteredPosts = () => {
    if (!posts || !posts.items) return [];
    if (filter === 'all') return posts.items;

    return posts.items.filter(item =>
      filter === 'tesla'
        ? item.category === 'Tesla'
        : item.category === 'Elon Musk'
    );
  };

  const renderFilters = () => (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
      <Tabs
        value={filter}
        onChange={(event, newValue) => setFilter(newValue)}
        centered
        indicatorColor="primary"
        textColor="primary"
      >
        <Tab label="All Posts" value="all" />
        <Tab label="Tesla Posts" value="tesla" />
        <Tab label="Elon Musk Posts" value="elon" />
      </Tabs>
    </Box>
  );

  return (
    <PageTemplate
      title="Reddit Posts"
      subtitle="Recent Reddit discussions about Elon Musk and Tesla"
      loadingMessage="Loading Reddit posts..."
      errorMessage={error}
      items={getFilteredPosts()}
      loading={loading}
      error={error}
      ItemComponent={RedditCard}
      itemPropName="post"
      lastUpdated={posts?.last_updated}
      renderFilters={renderFilters}
      emptyMessage="No Reddit posts found for this filter"
      gridItemProps={{ xs: 12, sm: 6, md: 4 }}
    />
  );
}

export default RedditPage;
