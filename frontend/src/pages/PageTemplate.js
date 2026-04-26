import React from 'react';
import { Container, Grid, Typography, Box, Button } from '@mui/material';
import Loading from '../components/Loading';

/*
 * This is a template for creating content pages.
 * Copy this file and customize it for each specific content type (Tweets, YouTube, Reddit, Insights)
 * 
 * To use this template:
 * 1. Import the appropriate API function and component
 * 2. Replace the placeholder values
 * 3. Implement any page-specific filtering or sorting
 */

function PageTemplate({
  title,                  // Page title (e.g., "Popular Tweets")
  subtitle,               // Page subtitle
  loadingMessage,         // Loading message
  errorMessage,           // Error message
  items,                  // Array of content items
  loading,                // Boolean loading state
  error,                  // Error state (null if no error)
  ItemComponent,          // React component to render each item
  itemPropName,           // Prop name expected by ItemComponent
  lastUpdated,            // Last updated timestamp
  renderFilters,          // Optional function to render filter controls
  emptyMessage = 'No items found',  // Message when no items are available
  gridItemProps = { xs: 12, sm: 6, md: 4 }  // Grid item properties
}) {
  
  // Render loading state
  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            {title}
          </Typography>
        </Box>
        <Loading message={loadingMessage} />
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
            {errorMessage || error}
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
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="subtitle1" color="text.secondary" paragraph>
            {subtitle}
          </Typography>
        )}
      </Box>

      {/* Optional filters */}
      {renderFilters && renderFilters()}

      {/* Content Grid */}
      {items?.length > 0 ? (
        <Grid container spacing={3}>
          {items.map((item, index) => (
            <Grid 
              item 
              {...gridItemProps} 
              key={item.id || item.url || index}
            >
              <ItemComponent {...{[itemPropName || ItemComponent.name.charAt(0).toLowerCase() + ItemComponent.name.slice(1).replace(/Card$/, '')]: item}} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="subtitle1">
            {emptyMessage}
          </Typography>
        </Box>
      )}

      {/* Last updated */}
      {lastUpdated && (
        <Box sx={{ mt: 4, textAlign: 'right' }}>
          <Typography variant="caption" color="text.secondary">
            Last updated: {new Date(lastUpdated).toLocaleString()}
          </Typography>
        </Box>
      )}
    </Container>
  );
}

export default PageTemplate; 