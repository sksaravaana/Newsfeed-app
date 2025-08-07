import React from 'react';
import {
  Box,
  Container,
  Typography,
  IconButton,
  Link,
} from '@mui/material';
import {
  GitHub as GitHubIcon,
  Twitter as TwitterIcon,
  Facebook as FacebookIcon,
} from '@mui/icons-material';

const Footer: React.FC = () => {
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
      <Container maxWidth="sm">
        <Typography variant="body2" color="text.secondary" align="center">
          {'Copyright © '}
          <Link color="inherit" href="https://github.com/yourusername/newsfeed-app">
            NewsFeed App
          </Link>{' '}
          {new Date().getFullYear()}
        </Typography>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 2 }}>
          <IconButton href="https://github.com/yourusername/newsfeed-app" target="_blank">
            <GitHubIcon />
          </IconButton>
          <IconButton href="#" target="_blank">
            <TwitterIcon />
          </IconButton>
          <IconButton href="#" target="_blank">
            <FacebookIcon />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
