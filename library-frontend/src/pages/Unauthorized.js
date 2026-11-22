import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Lock as LockIcon } from '@mui/icons-material';

const Unauthorized = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const handleGoBack = () => {
    navigate(-1); // Go back to previous page
  };
  
  const handleGoHome = () => {
    navigate('/');
  };
  
  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <LockIcon color="error" sx={{ fontSize: 80, mb: 2 }} />
        <Typography component="h1" variant="h3" gutterBottom>
          {t('unauthorized.title')}
        </Typography>
        <Typography variant="h6" color="textSecondary" paragraph>
          {t('unauthorized.message')}
        </Typography>
        <Typography variant="body1" color="textSecondary" paragraph>
          {t('unauthorized.contactAdmin')}
        </Typography>
        
        <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            onClick={handleGoBack}
            sx={{ mt: 1, mb: 2 }}
          >
            {t('common.goBack')}
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleGoHome}
            sx={{ mt: 1, mb: 2 }}
          >
            {t('common.goHome')}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Unauthorized;
