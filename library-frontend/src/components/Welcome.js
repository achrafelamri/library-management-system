import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Button, Paper, useTheme, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import { API_BASE_URL } from '../context/apiConfig';

// Styled Components
const FeatureCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

// Stats Card
const StatsCard = styled(Paper)(({ theme, index }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  borderRadius: '12px',
  boxShadow: '0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    background: 'rgba(255, 255, 255, 0.95)',
    '& .MuiTypography-h4': {
      color: theme.palette.primary.dark,
    },
  },
  '& .MuiTypography-h4': {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: theme.palette.primary.main,
    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  '& .MuiTypography-body1': {
    opacity: 0.7,
    fontSize: '1.1rem',
    marginTop: theme.spacing(1),
  },
  '& .stat-icon': {
    fontSize: '2.5rem',
    marginBottom: theme.spacing(2),
    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  '& .stat-badge': {
    position: 'absolute',
    top: theme.spacing(2),
    right: theme.spacing(2),
    fontSize: '0.8rem',
    fontWeight: 600,
    padding: theme.spacing(0.5, 1),
    borderRadius: '12px',
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    color: theme.palette.primary.main,
  }
}));

const Welcome = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const [stats, setStats] = useState({
    books: 0,
    users: 0,
    authors: 0,
    borrows: 0,
    loading: true
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [booksRes, usersRes, authorsRes, borrowsRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/books`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }),
          axios.get(`${API_BASE_URL}/api/users`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }),
          axios.get(`${API_BASE_URL}/api/authors`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }),
          axios.get(`${API_BASE_URL}/api/borrows`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } })
        ]);

        setStats({
          books: booksRes.data.length,
          users: usersRes.data.length,
          authors: authorsRes.data.length,
          borrows: borrowsRes.data.length,
          loading: false
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };

    fetchStats();
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      {/* Hero Section */}
      <Box sx={{ 
        background: '#ffffff',
        padding: theme.spacing(8, 0),
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'center', md: 'flex-start' },
            gap: theme.spacing(6),
            py: { xs: 6, md: 8 }
          }}>
            {/* Content Column */}
            <Box sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'center', md: 'flex-start' },
              gap: theme.spacing(4)
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4, gap: 4, flexWrap: 'wrap' }}>
                <Box
                  component="img"
                  src="/images/parliament-logo.png"
                  alt="Parlement du Maroc"
                  sx={{
                    height: '80px',
                    width: 'auto',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))'
                  }}
                />
                <Box
                  component="img"
                  src="/images/supmti-logo.png"
                  alt="SUPMTI Rabat"
                  sx={{
                    height: '80px',
                    width: 'auto',
                    display: 'block',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))'
                  }}
                />
              </Box>
              
              <Typography
                variant="h1"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em'
                }}
              >
                {t('welcome.title', 'Système de Gestion de la Bibliothèque')}
              </Typography>
              
              <Typography 
                variant="h5" 
                color="text.secondary" 
                paragraph 
                sx={{ 
                  maxWidth: '600px',
                  mb: 4,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  lineHeight: 1.6,
                  fontWeight: 400
                }}
              >
                {t('welcome.subtitle', 'Solution complète pour la gestion des ressources documentaires du Parlement du Maroc')}
              </Typography>

              <Box sx={{ 
                display: 'flex', 
                gap: 2,
                flexWrap: 'wrap',
                justifyContent: { xs: 'center', md: 'flex-start' }
              }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={() => navigate('/books')}
                  sx={{ 
                    px: 4,
                    py: 2,
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    borderRadius: '6px',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                    }
                  }}
                >
                  {t('welcome.get_started', 'Commencer')}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/about')}
                  sx={{ 
                    px: 4,
                    py: 2,
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    '&:hover': {
                      backgroundColor: 'primary.light',
                      borderColor: 'primary.dark',
                      color: 'primary.contrastText',
                    }
                  }}
                >
                  {t('welcome.learn_more', 'En savoir plus')}
                </Button>
              </Box>
            </Box>


          </Box>
        </Container>
      </Box>
      {/* Library Statistics Section */}
      <Container maxWidth="lg" sx={{ my: 8 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ 
          mb: 6, 
          fontWeight: 700,
          background: 'linear-gradient(135deg, #c41e3a 0%, #1e3a8a 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>
          {t('stats.title', 'Statistiques de la Bibliothèque')}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' }, gap: 4 }}>
          {stats.loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            [
              {
                title: t('stats.books', 'Livres'),
                value: stats.books,
                icon: '📚',
                badge: 'Total',
              },
              {
                title: t('stats.users', 'Utilisateurs'),
                value: stats.users,
                icon: '👤',
                badge: 'Actifs',
              },
              {
                title: t('stats.authors', 'Auteurs'),
                value: stats.authors,
                icon: '✍️',
                badge: 'Listés',
              },
              {
                title: t('stats.borrows', 'Emprunts'),
                value: stats.borrows,
                icon: '📅',
                badge: 'En cours',
              },
            ].map((stat, index) => (
              <StatsCard key={index} index={index}>
                <Box className="stat-badge">
                  {stat.badge}
                </Box>
                <Typography className="stat-icon">
                  {stat.icon}
                </Typography>
                <Typography variant="h4" component="h3" gutterBottom>
                  {stat.value}
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  {stat.title}
                </Typography>
              </StatsCard>
            ))
          )}
        </Box>
      </Container>
      {/* About Section */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 6 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
                {t('about.title', 'À Propos du Projet')}
              </Typography>
              <Typography paragraph sx={{ mb: 3 }}>
                {t('about.parliament', 'Ce projet a été développé dans le cadre d\'un stage au sein du Parlement du Maroc, visant à moderniser et optimiser la gestion des ressources documentaires.')}
              </Typography>
              <Typography paragraph sx={{ mb: 4 }}>
                {t('about.supmti', 'Réalisé par EL AMRI ACHRAF étudiant de 3ème année en Ingénierie des Systèmes d\'Information à SUPMTI Rabat, ce projet démontre l\'application des compétences acquises en développement web et en gestion de projet.')}
              </Typography>
            </Box>
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <Box
                component="img"
                src="/images/library-illustration.svg"
                alt="Library Illustration"
                sx={{
                  maxWidth: '100%',
                  height: 'auto',
                  maxHeight: '400px',
                  borderRadius: 2,
                  boxShadow: 3
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'background.paper', borderTop: `1px solid ${theme.palette.divider}`, py: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="textSecondary" align="center" sx={{ mb: { xs: 2, md: 0 } }}>
              &copy; 2025 {t('footer.rights', 'Tous droits réservés')} | {t('footer.parliament', 'Parlement du Maroc')} & {t('footer.supmti', 'SUPMTI Rabat')}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" color="textSecondary">
                {t('footer.developed_by', 'Développé par')}:
              </Typography>
              <Typography variant="body2" color="primary" fontWeight="medium">
                EL AMRI ACHRAF
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Welcome;
