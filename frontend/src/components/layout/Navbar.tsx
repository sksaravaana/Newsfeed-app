import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Badge,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Home as HomeIcon,
} from '@mui/icons-material';
import { useAppSelector } from '../../store';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const notifications = useAppSelector((state) => state.notifications);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            onClick={() => navigate('/feed')}
          >
            <HomeIcon />
          </IconButton>
          <Typography variant="h6" sx={{ ml: 2 }}>
            NewsFeed
          </Typography>
        </Box>
        <Box>
          {user && (
            <>
              <IconButton color="inherit">
                <Badge badgeContent={notifications.unreadCount} color="error">
                  <NotificationsIcon onClick={() => navigate('/notifications')} />
                </Badge>
              </IconButton>
              <IconButton color="inherit">
                <PersonIcon onClick={() => navigate('/profile')} />
              </IconButton>
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
