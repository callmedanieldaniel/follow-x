import React, { useState, useEffect } from 'react';
import { fetchInsights } from '../api';
import InsightCard from '../components/InsightCard';
import PageTemplate from './PageTemplate';

function InsightsPage() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadInsights = async () => {
      try {
        setLoading(true);
        const data = await fetchInsights();
        setInsights(data);
        setError(null);
      } catch (err) {
        setError('Failed to load insights. Please try again later.');
        console.error('Error loading insights:', err);
      } finally {
        setLoading(false);
      }
    };

    loadInsights();
  }, []);

  return (
    <PageTemplate
      title="AI Insights"
      subtitle="AI-generated analysis about Elon Musk and Tesla"
      loadingMessage="Loading insights..."
      errorMessage={error}
      items={insights?.items || []}
      loading={loading}
      error={error}
      ItemComponent={InsightCard}
      itemPropName="insight"
      lastUpdated={insights?.last_updated}
      emptyMessage="No insights found"
      gridItemProps={{ xs: 12, md: 6 }}
    />
  );
}

export default InsightsPage;
