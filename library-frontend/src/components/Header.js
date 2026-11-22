import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  IconButton, 
  Button, 
  Container,
  Menu,
  MenuItem,
  Divider,
  Avatar,
  Tooltip,
  useTheme,
  useMediaQuery,
  ListItemIcon as MuiListItemIcon
} from '@mui/material';
import { 
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  Book as BookIcon,
  People as PeopleIcon,
  LocalLibrary as LocalLibraryIcon
} from '@mui/icons-material';
import { useNavigate, Link as RouterLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';



const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const { t } = useTranslation();
  const { currentUser, logout } = useAuth();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const navItems = [
    { 
      label: t('nav.books', 'Books'), 
      path: '/books',
      icon: <BookIcon fontSize="small" />
    },
    { 
      label: t('nav.authors', 'Authors'), 
      path: '/authors',
      icon: <PeopleIcon fontSize="small" />
    },
    { 
      label: t('nav.users', 'Users'), 
      path: '/users',
      icon: <PeopleIcon fontSize="small" />
    },
    { 
      label: t('nav.borrows', 'Borrows'), 
      path: '/borrows',
      icon: <LocalLibraryIcon fontSize="small" />
    }
  ];

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate('/login');
  };



  // Mobile menu items
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
      PaperProps={{
        sx: {
          backgroundColor: '#1e3a8a',
          color: 'white',
          minWidth: 200,
          '& .Mui-selected': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.15)'
            }
          }
        }
      }}
    >
      {navItems.map((item) => (
        <MenuItem 
          key={item.path} 
          component={RouterLink} 
          to={item.path}
          onClick={handleMobileMenuClose}
          selected={location.pathname === item.path}
          sx={{
            color: 'rgba(255, 255, 255, 0.9)',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.08)'
            }
          }}
        >
          <MuiListItemIcon sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            {item.icon}
          </MuiListItemIcon>
          {item.label}
        </MenuItem>
      ))}
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', my: 1 }} />
      <MenuItem onClick={handleLogout}>
        <MuiListItemIcon sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
          <LogoutIcon fontSize="small" />
        </MuiListItemIcon>
        {t('auth.logout', 'Logout')}
      </MenuItem>
    </Menu>
  );

  // User ID Card Popup
  const UserIdCard = (
    <Menu
      anchorEl={anchorEl}
      open={isMenuOpen}
      onClose={handleMenuClose}
      PaperProps={{
        elevation: 4,
        sx: {
          width: 300,
          borderRadius: 2,
          overflow: 'hidden',
          p: 2,
          backgroundColor: '#1e3a8a',
          color: 'white',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          '&:before': {
            content: '""',
            display: 'block',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)'
          }
        }
      }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
    >
      <Box sx={{ textAlign: 'center', py: 2 }}>
        <Avatar 
          sx={{ 
            width: 80, 
            height: 80, 
            mx: 'auto',
            mb: 2,
            bgcolor: 'rgba(255, 255, 255, 0.2)',
            fontSize: '2rem',
            border: '3px solid rgba(255, 255, 255, 0.3)'
          }}
          src={currentUser?.avatar}
        >
          {currentUser?.fullName?.[0]?.toUpperCase() || 
           currentUser?.email?.[0]?.toUpperCase() || 
           <PersonIcon fontSize="large" />}
        </Avatar>
        
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
          {currentUser?.fullName || 'User Name'}
        </Typography>
        
        <Typography 
          variant="body2" 
          sx={{ 
            color: 'rgba(255, 255, 255, 0.8)',
            mb: 2,
            wordBreak: 'break-word'
          }}
        >
          {currentUser?.email || 'user@example.com'}
        </Typography>
        
        <Button
          variant="outlined"
          color="inherit"
          size="small"
          onClick={handleLogout}
          startIcon={<LogoutIcon />}
          sx={{
            mt: 1,
            borderRadius: '20px',
            borderColor: 'rgba(255, 255, 255, 0.3)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderColor: 'white'
            }
          }}
        >
          Sign Out
        </Button>
      </Box>
    </Menu>
  );

  return (
    <AppBar 
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #0c4b8e 100%)',
        color: 'white',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Container maxWidth={false}>
        <Toolbar disableGutters sx={{ minHeight: 64 }}>
          {/* Mobile Menu Button */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="open menu"
            sx={{ mr: 2, display: { md: 'none' } }}
            onClick={handleMobileMenuOpen}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Box 
            component={RouterLink}
            to="/dashboard"
            sx={{ 
              display: 'flex', 
              alignItems: 'center',
              textDecoration: 'none',
              color: 'inherit',
              mr: 2,
              '&:hover': {
                opacity: 0.9
              }
            }}
          >
            <Box
              component="img"
              src="/images/parliament-logo.png"
              alt="Library Logo"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIiBmaWxsPSJub25lIj4KICA8cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHJ4PSI0IiBmaWxsPSIjRkZGRkZGIiBzdHlsZT0iZmlsdGVyOiBkcm9wLXNoYWRvdygwcHggMnB4IDRweCByZ2JhKDAsMCwwLDAuMSkpIi8+CiAgPHRleHQgeD0iMjAiIHk9IjIyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM2NjY2NjYiPkxvZ288L3RleHQ+Cjwvc3ZnPg==';
              }}
              sx={{
                height: 36,
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))',
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'scale(1.05)'
                }
              }}
            />
            {!isMobile && (
              <Typography 
                variant="h6" 
                component="div" 
                sx={{ 
                  ml: 2,
                  fontWeight: 700, 
                  color: 'white',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                Library System
              </Typography>
            )}
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, ml: 4 }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={RouterLink}
                to={item.path}
                sx={{
                  my: 1,
                  mx: 0.5,
                  px: 2,
                  py: 1.5,
                  color: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  letterSpacing: '0.3px',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    transform: 'translateY(-1px)',
                  },
                  '&.active': {
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    fontWeight: 600,
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Right side */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Logout Button */}
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{
                textTransform: 'none',
                borderRadius: '20px',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                color: 'white',
                px: 2,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                },
                transition: 'all 0.2s ease-in-out',
                fontWeight: 500,
                letterSpacing: '0.5px'
              }}
            >
              {t('auth.logout', 'Logout')}
            </Button>
            
            {/* User Profile */}
            <Tooltip title={currentUser?.fullName || t('user.account', 'Account')}>
              <IconButton
                onClick={handleProfileMenuOpen}
                size="medium"
                sx={{ 
                  backgroundColor: isMenuOpen 
                    ? 'rgba(255, 255, 255, 0.15)' 
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  p: 1,
                  ml: 1,
                  border: '1px solid rgba(255, 255, 255, 0.15)'
                }}
                aria-controls={isMenuOpen ? 'account-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={isMenuOpen ? 'true' : undefined}
              >
                <Avatar 
                  sx={{ 
                    width: 36, 
                    height: 36, 
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    fontSize: '1rem',
                    fontWeight: 600,
                    border: '2px solid rgba(255, 255, 255, 0.3)'
                  }}
                  src={currentUser?.avatar}
                >
                  {currentUser?.fullName?.[0]?.toUpperCase() || 
                   currentUser?.email?.[0]?.toUpperCase() || 
                   <PersonIcon />}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Box>

          {/* Mobile Menu */}
          {renderMobileMenu}
          {UserIdCard}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
