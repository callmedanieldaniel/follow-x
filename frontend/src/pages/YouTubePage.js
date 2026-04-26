import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { fetchYouTubeVideos } from '../api';
import YouTubeCard from '../components/YouTubeCard';
import PageTemplate from './PageTemplate';

function YouTubePage() {
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadVideos = async () => {
      try {
        setLoading(true);
        const data = await fetchYouTubeVideos();
        setVideos(data);
        setError(null);
      } catch (err) {
        setError('Failed to load YouTube videos. Please try again later.');
        console.error('Error loading YouTube videos:', err);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  const filteredVideos = videos?.items?.filter((item) => {
    if (filter === 'all') return true;
    return filter === 'tesla' ? item.category === 'Tesla' : item.category === 'Elon Musk';
  }) || [];

  const renderFilters = () => (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
      <Tabs
        value={filter}
        onChange={(event, value) => setFilter(value)}
        centered
        indicatorColor="primary"
        textColor="primary"
      >
        <Tab label="All Videos" value="all" />
        <Tab label="Tesla Videos" value="tesla" />
        <Tab label="Elon Musk Videos" value="elon" />
      </Tabs>
    </Box>
  );

  return (
    <PageTemplate
      title="YouTube Videos"
      subtitle="Recent videos about Elon Musk and Tesla"
      loadingMessage="Loading YouTube videos..."
      errorMessage={error}
      items={filteredVideos}
      loading={loading}
      error={error}
      ItemComponent={YouTubeCard}
      itemPropName="video"
      lastUpdated={videos?.last_updated}
      renderFilters={renderFilters}
      emptyMessage="No YouTube videos found for this filter"
      gridItemProps={{ xs: 12, sm: 6, md: 4 }}
    />
  );
}

export default YouTubePage;
