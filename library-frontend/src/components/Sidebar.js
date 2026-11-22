import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
  Box,
  Typography,
  Collapse,
  IconButton,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Person as ProfileIcon,
  Settings as SettingsIcon,
  ExitToApp as LogoutIcon,
  ChevronLeft as ChevronLeftIcon,
  ExpandLess,
  ExpandMore,
  History as HistoryIcon,
  LibraryBooks as LibraryIcon,
} from '@mui/icons-material';

const Sidebar = ({ mobileOpen, handleDrawerToggle }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const { logout, currentUser } = useAuth();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = React.useState({
    catalog: false,
    management: false,
  });

  const handleClick = (item) => {
    setOpen({ ...open, [item]: !open[item] });
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      handleDrawerToggle();
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    {
      text: t('dashboard.title'),
      icon: <DashboardIcon />,
      path: '/dashboard',
    },
    {
      text: t('catalog.title'),
      icon: <LibraryIcon />,
      path: null,
      children: [
        { text: t('books.title'), path: '/books' },
        { text: t('categories.title'), path: '/categories' },
        { text: t('authors.title'), path: '/authors' },
      ],
    },
    {
      text: t('borrow.management'),
      icon: <HistoryIcon />,
      path: '/borrows',
    },
  ];

  if (currentUser?.role === 'ADMIN') {
    menuItems.push({
      text: t('admin.management'),
      icon: <SettingsIcon />,
      path: null,
      children: [
        { text: t('users.title'), path: '/users' },
        { text: t('settings.title'), path: '/settings' },
      ],
    });
  }

  const drawer = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: theme.palette.background.paper,
        borderRight: `1px solid ${theme.palette.divider}`,
      }}
    >
      {/* Sidebar Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box
            component="img"
            src="/assets/coat-of-arms.svg"
            alt="Logo"
            sx={{ height: 40, mr: 1 }}
          />
          <Typography variant="h6" noWrap>
            {t('app.name')}
          </Typography>
        </Box>
        {!isMobile && (
          <IconButton onClick={handleDrawerToggle}>
            <ChevronLeftIcon />
          </IconButton>
        )}
      </Box>

      {/* Navigation Items */}
      <List
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          '& .MuiListItemButton-root': {
            borderRadius: '0 24px 24px 0',
            mx: 1,
            '&.Mui-selected': {
              backgroundColor: theme.palette.primary.light,
              color: theme.palette.primary.contrastText,
              '&:hover': {
                backgroundColor: theme.palette.primary.main,
              },
              '& .MuiListItemIcon-root': {
                color: theme.palette.primary.contrastText,
              },
            },
            '&:hover': {
              backgroundColor: theme.palette.action.hover,
            },
          },
        }}
      >
        {menuItems.map((item, index) => (
          <React.Fragment key={item.text}>
            {item.children ? (
              <>
                <ListItem 
                  button 
                  onClick={() => handleClick(item.text.toLowerCase())}
                  sx={{
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover,
                    },
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                  {open[item.text.toLowerCase()] ? <ExpandLess /> : <ExpandMore />}
                </ListItem>
                <Collapse in={open[item.text.toLowerCase()]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children.map((child) => (
                      <ListItem
                        button
                        key={child.text}
                        selected={isActive(child.path)}
                        onClick={() => handleNavigation(child.path)}
                        sx={{ pl: 4 }}
                      >
                        <ListItemText primary={child.text} />
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              </>
            ) : (
              <ListItem
                button
                selected={isActive(item.path)}
                onClick={() => handleNavigation(item.path)}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            )}
            {index === 0 && <Divider sx={{ my: 1 }} />}
          </React.Fragment>
        ))}
      </List>

      {/* User Section */}
      <Box sx={{ p: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
        <ListItem
          button
          onClick={() => handleNavigation('/profile')}
          selected={isActive('/profile')}
          sx={{
            borderRadius: '8px',
            '&.Mui-selected': {
              backgroundColor: theme.palette.action.selected,
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
              },
            },
          }}
        >
          <ListItemIcon>
            <ProfileIcon />
          </ListItemIcon>
          <ListItemText 
            primary={currentUser?.fullName || t('profile.title')} 
            secondary={currentUser?.email}
            secondaryTypographyProps={{ noWrap: true }}
          />
        </ListItem>
        
        <ListItem
          button
          onClick={async () => {
            await logout();
            navigate('/login');
          }}
          sx={{
            borderRadius: '8px',
            color: theme.palette.error.main,
            '&:hover': {
              backgroundColor: 'rgba(211, 47, 47, 0.08)',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary={t('auth.logout')} />
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{
        width: { md: 240 },
        flexShrink: { md: 0 },
      }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 240,
            borderRight: 'none',
            boxShadow: theme.shadows[8],
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 240,
            borderRight: 'none',
            backgroundColor: theme.palette.background.paper,
          },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
