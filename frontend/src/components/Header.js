import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  IconButton,
  Box,
  Container,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Home as HomeIcon,
  Article as NewsIcon,
  Twitter as TwitterIcon,
  YouTube as YouTubeIcon,
  Reddit as RedditIcon,
  Psychology as InsightsIcon
} from '@mui/icons-material';

const navItems = [
  { name: 'Home', path: '/', icon: <HomeIcon /> },
  { name: 'News', path: '/news', icon: <NewsIcon /> },
  { name: 'Tweets', path: '/tweets', icon: <TwitterIcon /> },
  { name: 'YouTube', path: '/youtube', icon: <YouTubeIcon /> },
  { name: 'Reddit', path: '/reddit', icon: <RedditIcon /> },
  { name: 'Insights', path: '/insights', icon: <InsightsIcon /> },
];

function Header({ darkMode, toggleDarkMode }) {
  const location = useLocation();

  return (
    <AppBar position="sticky">
      <Container maxWidth="xl">
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ 
              display: 'flex', 
              alignItems: 'center',
              mr: 2,
              fontWeight: 'bold',
              letterSpacing: '.1rem'
            }}
          >
            FOLLOW-X
          </Typography>
          
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {navItems.map((item) => (
              <Button
                key={item.name}
                component={Link}
                to={item.path}
                sx={{ 
                  mx: 1, 
                  color: 'white',
                  borderBottom: location.pathname === item.path ? '2px solid white' : 'none',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  }
                }}
                startIcon={item.icon}
              >
                {item.name}
              </Button>
            ))}
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FormControlLabel
              control={
                <Switch
                  checked={darkMode}
                  onChange={toggleDarkMode}
                  color="default"
                />
              }
              label={
                <IconButton color="inherit" size="small">
                  {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                </IconButton>
              }
            />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header; 