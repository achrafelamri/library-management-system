import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Paper, 
  useTheme,
  useMediaQuery,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Chip
} from '@mui/material';
import { 
  Book as BookIcon, 
  People as PeopleIcon, 
  Person as PersonIcon, 
  SwapHoriz as BorrowIcon,
  Add as AddIcon,
  Event as EventIcon,
  CheckCircle as CheckCircleIcon,
  PersonAdd as PersonAddIcon,
  BookmarkAdd as BookmarkAddIcon,
  History as HistoryIcon,
  MoreVert as MoreVertIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  TrendingUp as TrendingUpIcon,
  LocalLibrary as LocalLibraryIcon,
  AccessTime as AccessTimeIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon
} from '@mui/icons-material';
import axios from 'axios';
import { API_BASE_URL } from './context/apiConfig';

const StatCard = ({ icon, title, value, color, onClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  return (
    <Card 
      onClick={onClick}
      sx={{ 
        height: '100%',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
        }
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <Box 
            sx={{
              backgroundColor: `${color}20`,
              borderRadius: '50%',
              width: 48,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 2,
              color: color
            }}
          >
            {icon}
          </Box>
          <Box>
            <Typography variant="h6" color="textSecondary">
              {title}
            </Typography>
            <Typography variant="h4" component="div" fontWeight="bold">
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

const QuickAction = ({ icon, title, description, onClick, buttonText }) => {
  return (
    <Paper 
      elevation={2} 
      sx={{ 
        p: 3, 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)'
        }
      }}
    >
      <Box display="flex" alignItems="center" mb={2}>
        <Box mr={2}>
          {icon}
        </Box>
        <Typography variant="h6" fontWeight="bold">
          {title}
        </Typography>
      </Box>
      <Typography variant="body2" color="textSecondary" mb={3} flexGrow={1}>
        {description}
      </Typography>
      <Button 
        variant="contained" 
        startIcon={<AddIcon />} 
        onClick={onClick}
        fullWidth
      >
        {buttonText}
      </Button>
    </Paper>
  );
};

const ActivityItem = ({ icon, primary, secondary, time, actionType }) => {
  const getActionColor = () => {
    switch(actionType) {
      case 'add': return 'success';
      case 'update': return 'info';
      case 'delete': return 'error';
      default: return 'primary';
    }
  };

  return (
    <ListItem alignItems="flex-start" sx={{ px: 0 }}>
      <ListItemIcon sx={{ minWidth: 40 }}>
        <Avatar sx={{ bgcolor: 'action.hover', width: 36, height: 36 }}>
          {icon}
        </Avatar>
      </ListItemIcon>
      <ListItemText
        primary={
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" component="span">
              {primary}
            </Typography>
            <Chip 
              label={time} 
              size="small" 
              variant="outlined" 
              color={getActionColor()}
              sx={{ height: 20, fontSize: '0.7rem' }}
            />
          </Box>
        }
        secondary={<Typography variant="caption" color="text.secondary">{secondary}</Typography>}
      />
    </ListItem>
  );
};

// Popular Books Carousel Component
const PopularBooksCarousel = ({ books }) => {
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = books.length;

  const handleNext = () => {
    setActiveStep((prevStep) => (prevStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => (prevStep - 1 + maxSteps) % maxSteps);
  };

  return (
    <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">Popular Books</Typography>
        <Box>
          <IconButton size="small" onClick={handleBack}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton size="small" onClick={handleNext}>
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, p: 2 }}>
        <img 
          src={books[activeStep].coverImage || 'https://via.placeholder.com/100x150'} 
          alt={books[activeStep].title}
          style={{ 
            width: 100, 
            height: 150, 
            objectFit: 'cover',
            borderRadius: 4,
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        />
        <Box>
          <Typography variant="subtitle1" fontWeight="bold">{books[activeStep].title}</Typography>
          <Typography variant="body2" color="textSecondary" gutterBottom>
            by {books[activeStep].author}
          </Typography>
          <Box display="flex" alignItems="center" mb={1}>
            {[...Array(5)].map((_, i) => (
              i < books[activeStep].rating ? 
                <StarIcon key={i} color="warning" fontSize="small" /> : 
                <StarBorderIcon key={i} color="warning" fontSize="small" />
            ))}
            <Typography variant="caption" color="textSecondary" ml={1}>
              ({books[activeStep].reviews} reviews)
            </Typography>
          </Box>
          <Typography variant="body2" paragraph>
            {books[activeStep].description?.substring(0, 150)}...
          </Typography>
          <Button 
            variant="outlined" 
            size="small" 
            startIcon={<BookIcon />}
            onClick={() => window.location.href = `/books/${books[activeStep].id}`}
          >
            View Details
          </Button>
        </Box>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
        {books.map((book, index) => (
          <div 
            key={book.id} 
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: activeStep === index ? 'primary.main' : 'grey.400',
              margin: '0 4px',
              cursor: 'pointer'
            }}
            onClick={() => setActiveStep(index)}
          />
        ))}
      </Box>
    </Paper>
  );
};

// Quick Stats Component
const QuickStats = ({ stats }) => {
  const statItems = [
    {
      icon: <TrendingUpIcon color="primary" />,
      title: 'Monthly Visits',
      value: '1,245',
      change: '+12%',
      isPositive: true
    },
    {
      icon: <LocalLibraryIcon color="secondary" />,
      title: 'Active Readers',
      value: '328',
      change: '+8%',
      isPositive: true
    },
    {
      icon: <AccessTimeIcon color="warning" />,
      title: 'Avg. Reading Time',
      value: '24 min',
      change: '-2%',
      isPositive: false
    },
    {
      icon: <StarIcon color="success" />,
      title: 'Satisfaction',
      value: '4.8/5',
      change: '+0.2',
      isPositive: true
    }
  ];

  return (
    <Grid container spacing={2}>
      {statItems.map((stat, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 2, 
              border: '1px solid', 
              borderColor: 'divider', 
              borderRadius: 2,
              height: '100%',
              '&:hover': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }
            }}
          >
            <Box display="flex" alignItems="center" mb={1}>
              <Box sx={{ 
                bgcolor: 'action.hover', 
                p: 1, 
                borderRadius: '50%',
                display: 'flex',
                mr: 2
              }}>
                {stat.icon}
              </Box>
              <Box>
                <Typography variant="body2" color="textSecondary">{stat.title}</Typography>
                <Box display="flex" alignItems="center">
                  <Typography variant="h6" fontWeight="bold" mr={1}>
                    {stat.value}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    color={stat.isPositive ? 'success.main' : 'error.main'}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    {stat.change}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalAuthors: 0,
    totalUsers: 0,
    activeBorrows: 0
  });
  
  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      icon: <BookIcon fontSize="small" />,
      primary: 'New book added',
      secondary: 'Introduction to React added to the library',
      time: '2 mins ago',
      actionType: 'add'
    },
    {
      id: 2,
      icon: <PersonIcon fontSize="small" />,
      primary: 'New member joined',
      secondary: 'John Doe registered as a new member',
      time: '1 hour ago',
      actionType: 'add'
    },
    {
      id: 3,
      icon: <BorrowIcon fontSize="small" />,
      primary: 'Book borrowed',
      secondary: 'Clean Code borrowed by Jane Smith',
      time: '3 hours ago',
      actionType: 'update'
    },
    {
      id: 4,
      icon: <BookmarkAddIcon fontSize="small" />,
      primary: 'New author added',
      secondary: 'Robert C. Martin added to authors',
      time: '5 hours ago',
      actionType: 'add'
    },
    {
      id: 5,
      icon: <CheckCircleIcon fontSize="small" />,
      primary: 'Book returned',
      secondary: 'Design Patterns returned by Alex Johnson',
      time: '1 day ago',
      actionType: 'update'
    }
  ]);
  
  const [popularBooks, setPopularBooks] = useState([
    {
      id: 1,
      title: "Clean Code: A Handbook of Agile Software Craftsmanship",
      author: "Robert C. Martin",
      coverImage: "https://m.media-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg",
      rating: 5,
      reviews: 128,
      description: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. But it doesn't have to be that way."
    },
    {
      id: 2,
      title: "Design Patterns: Elements of Reusable Object-Oriented Software",
      author: "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
      coverImage: "https://m.media-amazon.com/images/I/51kuc0iWoKL._SX258_BO1,204,203,200_.jpg",
      rating: 4,
      reviews: 95,
      description: "Capturing a wealth of experience about the design of object-oriented software, four top-notch designers present a catalog of simple and succinct solutions to commonly occurring design problems."
    },
    {
      id: 3,
      title: "The Pragmatic Programmer: Your Journey To Mastery",
      author: "Andrew Hunt, David Thomas",
      coverImage: "https://m.media-amazon.com/images/I/51W1sBPO7tL._SX380_BO1,204,203,200_.jpg",
      rating: 5,
      reviews: 210,
      description: "The Pragmatic Programmer is one of those rare tech books you'll read, re-read, and read again over the years. Whether you're new to the field or an experienced practitioner, you'll come away with fresh insights each and every time."
    }
  ]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        };

        // In a real app, you might want to use Promise.all for parallel requests
        const booksRes = await axios.get(`${API_BASE_URL}/api/books/count`, { headers });
        const authorsRes = await axios.get(`${API_BASE_URL}/api/authors/count`, { headers });
        const usersRes = await axios.get(`${API_BASE_URL}/api/users/count`, { headers });
        const borrowsRes = await axios.get(`${API_BASE_URL}/api/borrows/active-count`, { headers });

        setStats({
          totalBooks: booksRes.data.count || 0,
          totalAuthors: authorsRes.data.count || 0,
          totalUsers: usersRes.data.count || 0,
          activeBorrows: borrowsRes.data.count || 0
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Welcome back! Here's what's happening with your library today.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<BookIcon fontSize="large" />}
            title="Total Books"
            value={stats.totalBooks}
            color="#4CAF50"
            onClick={() => navigate('/books')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<PersonIcon fontSize="large" />}
            title="Authors"
            value={stats.totalAuthors}
            color="#2196F3"
            onClick={() => navigate('/authors')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<PeopleIcon fontSize="large" />}
            title="Users"
            value={stats.totalUsers}
            color="#9C27B0"
            onClick={() => navigate('/users')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<BorrowIcon fontSize="large" />}
            title="Active Borrows"
            value={stats.activeBorrows}
            color="#FF9800"
            onClick={() => navigate('/borrows')}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />
      
      {/* Quick Stats */}
      <Box mb={4}>
        <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" mb={3}>
          Library Overview
        </Typography>
        <QuickStats />
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Popular Books */}
      <Box mb={4}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <PopularBooksCarousel books={popularBooks} />
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 3, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)'
              }}
            >
              <LocalLibraryIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Library Hours
              </Typography>
              <Typography variant="body2" color="textSecondary" paragraph>
                Monday - Friday: 9:00 AM - 8:00 PM
              </Typography>
              <Typography variant="body2" color="textSecondary" paragraph>
                Saturday: 10:00 AM - 6:00 PM
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Sunday: 12:00 PM - 5:00 PM
              </Typography>
              <Button 
                variant="contained" 
                color="primary" 
                sx={{ mt: 3 }}
                onClick={() => window.open('/contact', '_blank')}
              >
                Contact Us
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Quick Actions */}
      <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" mb={3}>
        Quick Actions
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <QuickAction
            icon={<BookIcon color="primary" fontSize="large" />}
            title="Add New Book"
            description="Add a new book to your library collection."
            buttonText="Add Book"
            onClick={() => navigate('/books/new')}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <QuickAction
            icon={<PersonIcon color="primary" fontSize="large" />}
            title="Add New Author"
            description="Add a new author to your library."
            buttonText="Add Author"
            onClick={() => navigate('/authors/new')}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <QuickAction
            icon={<BorrowIcon color="primary" fontSize="large" />}
            title="New Borrow"
            description="Process a new book borrowing."
            buttonText="Create Borrow"
            onClick={() => navigate('/borrows/new')}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Recent Activity */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" mb={3}>
            Recent Activity
          </Typography>
          <Paper elevation={0} sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
              {recentActivities.map((activity) => (
                <React.Fragment key={activity.id}>
                  <ActivityItem
                    icon={activity.icon}
                    primary={activity.primary}
                    secondary={activity.secondary}
                    time={activity.time}
                    actionType={activity.actionType}
                  />
                  {activity.id !== recentActivities.length && <Divider variant="inset" component="li" />}
                </React.Fragment>
              ))}
            </List>
            <Box textAlign="center" mt={2}>
              <Button 
                variant="text" 
                size="small" 
                startIcon={<HistoryIcon />}
                onClick={() => navigate('/activity')}
              >
                View All Activity
              </Button>
            </Box>
          </Paper>
        </Grid>
        
        {/* Upcoming Returns */}
        <Grid item xs={12} md={4}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" mb={3}>
            Upcoming Returns
          </Typography>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 2, 
              border: '1px solid', 
              borderColor: 'divider', 
              borderRadius: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 300
            }}
          >
            <EventIcon color="action" sx={{ fontSize: 60, mb: 2, opacity: 0.5 }} />
            <Typography variant="body1" color="textSecondary" align="center" mb={2}>
              No upcoming returns in the next 7 days
            </Typography>
            <Button 
              variant="outlined" 
              startIcon={<SwapHorizIcon />}
              onClick={() => navigate('/borrows')}
            >
              View All Borrows
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
