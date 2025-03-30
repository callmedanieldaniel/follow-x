import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          {'Follow-X: Tracking Elon Musk & Tesla © '}
          {new Date().getFullYear()}
          {' | '}
          <Link color="inherit" href="https://github.com/yourusername/follow-x" target="_blank">
            GitHub
          </Link>
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer; 