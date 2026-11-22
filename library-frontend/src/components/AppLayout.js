import React, { useEffect } from 'react';
import { 
  Box, 
  Container, 
  CssBaseline,
  Typography,
  Link,
  useTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from './Header';

// Styled components
const MainContent = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3, 0),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2, 0),
  },
  backgroundColor: theme.palette.background.default,
  minHeight: 'calc(100vh - 64px)', // Adjust based on header height
}));

const AppLayout = ({ children }) => {
  const theme = useTheme();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Handle redirection if user is not authenticated
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <CssBaseline />
        
        {/* Header */}
        <Header />

        {/* Main Content */}
        <MainContent>
          <Container maxWidth="xl">
            {children}
          </Container>
        </MainContent>

        {/* Footer */}
        <Box 
          component="footer" 
          sx={{ 
            py: 3,
            backgroundColor: theme.palette.grey[100],
            borderTop: `1px solid ${theme.palette.divider}`,
            mt: 'auto'
          }}
        >
          <Container maxWidth="xl">
            <Box 
              display="flex" 
              flexDirection={{ xs: 'column', md: 'row' }}
              justifyContent="space-between" 
              alignItems="center"
              gap={2}
            >
              <Box display="flex" flexDirection="column">
                <Typography variant="body2" color="text.secondary">
                  {`© ${new Date().getFullYear()} Parliament of Morocco - All Rights Reserved`}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem', mt: 0.5 }}>
                  Developed by: EL AMRI ACHRAF
                </Typography>
              </Box>
              
              <Box display="flex" gap={3}>
                <Link href="mailto:elamri.achraf123@gmail.com" color="text.secondary" variant="body2">
                  elamri.achraf123@gmail.com
                </Link>
                <Link href="tel:+212709602916" color="text.secondary" variant="body2">
                  +212 709602916
                </Link>
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>

  );
};

export default AppLayout;
