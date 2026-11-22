import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Menu,
  MenuItem,
  Typography,
  IconButton,
  Avatar,
  Divider,
  ListItemIcon
} from "@mui/material";
import {
  Menu as MenuIcon,
  AccountCircle,
  Logout,
  Person,
  People,
  LocalLibrary,
  MenuBook
} from "@mui/icons-material";

// Import the Moroccan coat of arms logo
import moroccoCoatOfArms from '../assets/morocco-coat-of-arms.png';

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = useState(null);

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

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
    handleMenuClose();
    logout();
    navigate("/login");
  };

  if (!currentUser) return null;

  const menuId = 'primary-search-account-menu';
  const mobileMenuId = 'primary-search-account-menu-mobile';

  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      id={menuId}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem component={RouterLink} to="/profile" onClick={handleMenuClose}>
        <ListItemIcon>
          <Person fontSize="small" />
        </ListItemIcon>
        {t('user.profile')}
      </MenuItem>
      <Divider />
      <MenuItem onClick={handleLogout}>
        <ListItemIcon>
          <Logout fontSize="small" />
        </ListItemIcon>
        {t("nav.logout")}
      </MenuItem>
    </Menu>
  );

  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      <MenuItem component={RouterLink} to="/books" onClick={handleMobileMenuClose}>
        <ListItemIcon>
          <MenuBook fontSize="small" />
        </ListItemIcon>
        {t("nav.books")}
      </MenuItem>
      <MenuItem component={RouterLink} to="/authors" onClick={handleMobileMenuClose}>
        <ListItemIcon>
          <People fontSize="small" />
        </ListItemIcon>
        {t("nav.authors")}
      </MenuItem>
      <MenuItem component={RouterLink} to="/borrows" onClick={handleMobileMenuClose}>
        <ListItemIcon>
          <LocalLibrary fontSize="small" />
        </ListItemIcon>
        {t("nav.borrows")}
      </MenuItem>
      <MenuItem component={RouterLink} to="/users" onClick={handleMobileMenuClose}>
        <ListItemIcon>
          <People fontSize="small" />
        </ListItemIcon>
        {t("nav.users")}
      </MenuItem>
    </Menu>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="fixed" 
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: 'linear-gradient(135deg, #1e3a8a 0%, #0c4b8e 100%)',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="open drawer"
            sx={{ mr: 2, display: { sm: 'none' } }}
            onClick={handleMobileMenuOpen}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ display: { xs: 'none', sm: 'block' }, mr: 4 }}
          >
            Library
          </Typography>

          <Box sx={{ 
            display: { xs: 'none', sm: 'flex' }, 
            flexGrow: 1,
            ml: 4
          }}>
            {[
              { to: "/books", label: t("nav.books"), icon: <MenuBook /> },
              { to: "/authors", label: t("nav.authors"), icon: <People /> },
              { to: "/borrows", label: t("nav.borrows"), icon: <LocalLibrary /> },
              { to: "/users", label: t("nav.users"), icon: <People /> }
            ].map((item) => (
              <Button
                key={item.to}
                component={RouterLink}
                to={item.to}
                color="inherit"
                startIcon={item.icon}
                sx={{
                  my: 1,
                  mx: 0.5,
                  px: 2,
                  py: 1.5,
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

          <Box sx={{ flexGrow: 1 }} />
          
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            pr: 2
          }}>
            <Typography 
              variant="body1" 
              sx={{ 
                mr: 1, 
                display: { xs: 'none', md: 'block' },
                fontWeight: 500,
                fontSize: '0.95rem',
                letterSpacing: '0.3px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}
            >
              {currentUser?.fullName || t('user.profile')}
            </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center',
              borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
              pl: 2,
              ml: 1,
              height: '40px'
            }}>
              <Box
                component="img"
                src="/images/morocco-coat-of-arms.png"
                alt="Coat of Arms of Morocco"
                sx={{
                  height: '36px',
                  width: 'auto',
                  objectFit: 'contain',
                  mr: 2,
                  filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'scale(1.05)'
                  }
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
              <IconButton
                size="medium"
                edge="end"
                aria-label="account of current user"
                aria-controls={menuId}
                aria-haspopup="true"
                onClick={handleProfileMenuOpen}
                color="inherit"
                sx={{ 
                  ml: 1,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  }
                }}
              >
                {currentUser?.avatarUrl ? (
                  <Avatar 
                    alt={currentUser.fullName} 
                    src={currentUser.avatarUrl} 
                    sx={{ width: 32, height: 32 }}
                  />
                ) : (
                  <AccountCircle sx={{ width: 28, height: 28 }} />
                )}
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      {renderMobileMenu}
      {renderMenu}
    </Box>
  );
}

export default Navbar;
