import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { borrowsApi, booksApi, usersApi } from '../api/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { 
  Container, Typography, Box, TextField, Button, Paper, Table, 
  TableBody, TableCell, TableContainer, TableHead, TableRow, 
  IconButton, CircularProgress, Alert, Snackbar, useTheme,
  useMediaQuery, Tooltip, Card, CardHeader, CardContent, InputAdornment,
  Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText,
  FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel,
  Chip, Badge, Avatar, Collapse, Grid
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Refresh as RefreshIcon,
  Book as BookIcon,
  Person as PersonIcon,
  Event as EventIcon,
  EventAvailable as EventAvailableIcon,
  EventNote as EventNoteIcon,
  CheckCircle as CheckCircleIcon,
  Save as SaveIcon
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import {
  StyledTableContainer,
  StyledPaper,
  StyledButton,
  StyledTableRow,
  StyledTextField,
  StyledSelect,
  SectionHeader
} from '../styles/componentStyles';

const Borrows = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // State for data and UI
  const [borrows, setBorrows] = useState([]);
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState({
    borrows: true,
    books: true,
    users: true,
    form: false,
    action: null // 'create' | 'update' | 'delete' | 'return'
  });
  
  // Form state
  const [formData, setFormData] = useState({
    bookId: '',
    userId: '',
    borrowDate: new Date(),
    returnDate: null,
    returned: false
  });
  
  const [editingId, setEditingId] = useState(null);
  const [formExpanded, setFormExpanded] = useState(true);
  const [error, setError] = useState('');
  
  // Modal state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedBorrow, setSelectedBorrow] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const [isEditingReturnDate, setIsEditingReturnDate] = useState(false);
  
  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Handle API errors
  const handleApiError = useCallback((error, context = '') => {
    console.error(`Error in ${context}:`, error);
    
    let errorMessage = t(`borrows.error_${context}`) || t('common.error_occurred');
    
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      errorMessage = t('auth.session_expired');
      setTimeout(() => {
        navigate('/login', { state: { from: location }, replace: true });
      }, 2000);
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    
    setSnackbar({
      open: true,
      message: errorMessage,
      severity: 'error'
    });
    
    return errorMessage;
  }, [navigate, location, t]);


  // Data fetching functions
  const fetchBorrows = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, borrows: true }));
      
      // Fetch all necessary data in parallel using our API service
      const [borrowsRes, booksRes, usersRes] = await Promise.all([
        borrowsApi.getAll(),
        booksApi.getAll(),
        usersApi.getAll()
      ]);

      // Map books and users for easy lookup
      const booksMap = {};
      const booksData = Array.isArray(booksRes.data) ? booksRes.data : [];
      booksData.forEach(book => {
        booksMap[book.id] = book;
      });

      const usersMap = {};
      const usersData = Array.isArray(usersRes.data) ? usersRes.data : [];
      usersData.forEach(user => {
        usersMap[user.id] = user;
      });

      // Enhance borrows with book and user data
      const borrowsData = Array.isArray(borrowsRes.data) ? borrowsRes.data : [];
      const enhancedBorrows = borrowsData.map(borrow => ({
        ...borrow,
        book: booksMap[borrow.bookId] || { id: borrow.bookId, title: 'Unknown Book' },
        user: usersMap[borrow.userId] || { id: borrow.userId, fullName: 'Unknown User' },
        borrowDate: borrow.borrowDate || borrow.borrowedDate,
        returnDate: borrow.returnDate || borrow.returnedDate,
        returned: borrow.returned || !!borrow.returnDate || !!borrow.returnedDate
      }));

      setBorrows(enhancedBorrows);
      setBooks(booksData);
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching data:', error);
      handleApiError(error, 'fetch_borrows');
    } finally {
      setLoading(prev => ({ ...prev, borrows: false }));
    }
  }, [handleApiError]);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, books: true }));
      
      const response = await booksApi.getAll();
      const booksData = Array.isArray(response.data) ? response.data : [];
      console.log('Fetched books:', booksData);
      if (booksData.length > 0) {
        console.log('First book structure:', booksData[0]);
      }
      setBooks(booksData);
    } catch (error) {
      console.error('Error fetching books:', error);
      handleApiError(error, 'fetch_books');
      setBooks([]);
    } finally {
      setLoading(prev => ({ ...prev, books: false }));
    }
  }, [handleApiError]);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, users: true }));
      
      const response = await usersApi.getAll();
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Error fetching users:', error);
      handleApiError(error, 'fetch_users');
      setUsers([]);
    } finally {
      setLoading(prev => ({ ...prev, users: false }));
    }
  }, [handleApiError]);

  // Form handlers
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  const handleDateChange = (name) => (date) => {
    setFormData(prev => ({
      ...prev,
      [name]: date
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.bookId || !formData.userId) {
      setSnackbar({
        open: true,
        message: 'Please select both a book and a user',
        severity: 'error'
      });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No authentication token found');
      
      setLoading(prev => ({ ...prev, form: true, action: 'create' }));
      
      // Format dates to ISO string
      const borrowDate = formData.borrowDate instanceof Date 
        ? formData.borrowDate.toISOString().split('T')[0]
        : formData.borrowDate;
        
      const returnDate = formData.returned && formData.returnDate
        ? (formData.returnDate instanceof Date 
            ? formData.returnDate.toISOString().split('T')[0] 
            : formData.returnDate)
        : null;
      
      const borrowData = {
        bookId: Number(formData.bookId),
        userId: Number(formData.userId),
        borrowDate: borrowDate,
        returnDate: returnDate,
        returned: formData.returned || false
      };

      if (editingId) {
        // Update existing borrow
        await borrowsApi.update(editingId, borrowData);
        setSnackbar({
          open: true,
          message: 'Borrow record updated successfully',
          severity: 'success'
        });
      } else {
        // Create new borrow
        await borrowsApi.create(borrowData);
        setSnackbar({
          open: true,
          message: 'Book borrowed successfully',
          severity: 'success'
        });
      }
      
      await fetchBorrows();
      resetForm();
      
    } catch (error) {
      console.error('Error saving borrow record:', error);
      const errorMsg = editingId 
        ? 'Error updating borrow record' 
        : 'Error creating borrow record';
      
      setSnackbar({
        open: true,
        message: error.response?.data?.message || errorMsg,
        severity: 'error'
      });
    } finally {
      setLoading(prev => ({ ...prev, form: false, action: null }));
    }
  };

  const handleReturnClick = (borrow) => {
    setSelectedBorrow(borrow);
    setReturnDate(borrow.returnDate ? new Date(borrow.returnDate) : new Date());
    setIsEditingReturnDate(false);
    setShowDatePicker(true);
  };

  const handleEditReturnDate = (borrow) => {
    setSelectedBorrow(borrow);
    setReturnDate(borrow.returnDate ? new Date(borrow.returnDate) : new Date());
    setIsEditingReturnDate(true);
    setShowDatePicker(true);
  };

  const handleReturn = async () => {
    if (!returnDate) {
      setSnackbar({
        open: true,
        message: 'Please select a return date',
        severity: 'error'
      });
      return;
    }
    
    const borrowId = selectedBorrow.id;
    
    try {
      setLoading(prev => ({ ...prev, [borrowId]: true, action: isEditingReturnDate ? 'edit' : 'return' }));
      
      // Format the return date to match backend expectations
      const formattedReturnDate = returnDate instanceof Date 
        ? returnDate.toISOString().split('T')[0]
        : returnDate;
      
      // Update the borrow with the new return date
      await borrowsApi.markAsReturned(borrowId, formattedReturnDate);
      
      // Show success message
      setSnackbar({
        open: true,
        message: isEditingReturnDate 
          ? 'Return date updated successfully' 
          : 'Book marked as returned successfully',
        severity: 'success'
      });
      
      // Refresh the data from the server
      await fetchBorrows();
      
      // Close the date picker modal and reset states
      setShowDatePicker(false);
      setIsEditingReturnDate(false);
      setReturnDate(null);
      
    } catch (error) {
      console.error('Error in handleReturn:', error);
      
      // Show error message
      const errorMessage = handleApiError(
        error, 
        isEditingReturnDate ? 'update_return_date' : 'mark_returned'
      );
      
      // Update the UI optimistically
      setBorrows(prevBorrows => 
        prevBorrows.map(borrow => 
          borrow.id === borrowId 
            ? { 
                ...borrow, 
                returned: true, 
                status: 'RETURNED',
                returnDate: returnDate
              } 
            : borrow
        )
      );
    } finally {
      setLoading(prev => ({ ...prev, [borrowId]: false, action: null }));
    }
  };

  const handleDelete = async (borrowId) => {
    // Show confirmation dialog
    setSnackbar({
      open: true,
      message: 'Are you sure you want to delete this borrow record?',
      severity: 'warning',
      action: (
        <>
          <Button 
            color="inherit" 
            size="small" 
            onClick={async () => {
              try {
                setLoading(prev => ({ ...prev, [borrowId]: true, action: 'delete' }));
                
                await borrowsApi.delete(borrowId);
                
                setSnackbar({
                  open: true,
                  message: 'Borrow record deleted successfully',
                  severity: 'success'
                });
                
                await fetchBorrows();
              } catch (error) {
                console.error('Error deleting borrow:', error);
                handleApiError(error, 'delete_borrow');
              } finally {
                setLoading(prev => ({ ...prev, [borrowId]: false, action: null }));
              }
            }}
          >
            Yes
          </Button>
          <Button 
            color="inherit" 
            size="small" 
            onClick={() => setSnackbar(prev => ({ ...prev, open: false }))}
          >
            No
          </Button>
        </>
      )
    });
  };

  const resetForm = () => {
    setFormData({
      bookId: '',
      userId: '',
      borrowDate: new Date(),
      returnDate: null,
      returned: false
    });
    setEditingId(null);
  };
  
  // Close snackbar
  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  // Initial data load
  useEffect(() => {
    const loadData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No authentication token found');
        }

        // Fetch all data in parallel
        await Promise.all([
          fetchBorrows(),
          fetchBooks(),
          fetchUsers()
        ]);
      } catch (error) {
        console.error('Error loading initial data:', error);
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('token');
          setError(t('auth.session_expired'));
          setTimeout(() => {
            navigate('/login', { state: { from: location }, replace: true });
          }, 2000);
        } else {
          setError(t('common.error_loading_data'));
        }
      }
    };
    
    loadData();
  }, [fetchBorrows, fetchBooks, fetchUsers, navigate, location, t]);

  // Show loading state if any data is still loading
  if (loading.borrows || loading.books || loading.users) {
    return (
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        minHeight: '50vh'
      }}>
        <CircularProgress size={60} thickness={4} />
        <Typography variant="h6" sx={{ mt: 3, color: 'text.secondary' }}>
          Loading borrow records...
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <SectionHeader>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Borrow Management
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<RefreshIcon />}
            onClick={fetchBorrows}
            disabled={loading.borrows}
            sx={{ ml: 2 }}
          >
            Refresh
          </Button>
        </Box>
      </SectionHeader>

      {/* Stats Card */}
      <Box sx={{ mb: 4, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
        <Card sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>TOTAL BORROWED</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>{borrows.length}</Typography>
              </div>
              <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }}>
                <BookIcon />
              </Avatar>
            </Box>
          </CardContent>
        </Card>
        
        <Card sx={{ bgcolor: 'success.main', color: 'success.contrastText' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>RETURNED</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {borrows.filter(b => b.returned || b.returnDate).length}
                </Typography>
              </div>
              <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }}>
                <EventAvailableIcon />
              </Avatar>
            </Box>
          </CardContent>
        </Card>
        
        <Card sx={{ bgcolor: 'warning.main', color: 'warning.contrastText' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>ACTIVE BORROWS</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {borrows.filter(b => !b.returned && !b.returnDate).length}
                </Typography>
              </div>
              <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }}>
                <EventIcon />
              </Avatar>
            </Box>
          </CardContent>
        </Card>
        
        <Card sx={{ bgcolor: 'info.main', color: 'info.contrastText' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>TOTAL USERS</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>{users.length}</Typography>
              </div>
              <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }}>
                <PersonIcon />
              </Avatar>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Add/Edit Form */}
      <StyledPaper sx={{ mb: 4 }}>
        <Box 
          sx={{ 
            p: 2, 
            bgcolor: 'primary.main', 
            color: 'primary.contrastText',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            borderRadius: '4px 4px 0 0'
          }}
          onClick={() => setFormExpanded(!formExpanded)}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {editingId ? 'Edit Borrow Record' : 'New Borrow Record'}
          </Typography>
          <IconButton color="inherit" size="small">
            {formExpanded ? <CloseIcon /> : <AddIcon />}
          </IconButton>
        </Box>
        
        <Collapse in={formExpanded}>
          <Box sx={{ p: 3 }}>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth margin="normal" required>
                    <InputLabel id="book-select-label">Book *</InputLabel>
                    <Select
                      labelId="book-select-label"
                      id="bookId"
                      name="bookId"
                      value={formData.bookId}
                      onChange={handleInputChange}
                      label="Book *"
                      disabled={loading.form}
                      startAdornment={
                        <InputAdornment position="start">
                          <BookIcon color="action" />
                        </InputAdornment>
                      }
                    >
                      {books
                        .filter(book => !book.borrowed)
                        .map(book => {
                          const title = book.title || book.name || `Book #${book.id}`;
                          let authorName = '';
                          
                          if (book.authorName) {
                            authorName = book.authorName;
                          } else if (book.author?.name) {
                            authorName = book.author.name;
                          } else if (book.author) {
                            authorName = typeof book.author === 'string' ? book.author : '';
                          }
                          
                          return (
                            <MenuItem key={book.id} value={book.id}>
                              {title}{authorName ? ` - ${authorName}` : ''}
                            </MenuItem>
                          );
                        })}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth margin="normal" required>
                    <InputLabel id="user-select-label">User *</InputLabel>
                    <Select
                      labelId="user-select-label"
                      id="userId"
                      name="userId"
                      value={formData.userId}
                      onChange={handleInputChange}
                      label="User *"
                      disabled={loading.form}
                      startAdornment={
                        <InputAdornment position="start">
                          <PersonIcon color="action" />
                        </InputAdornment>
                      }
                    >
                      {users.map(user => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.fullName || user.name} - {user.email}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} sm={6} md={2}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Borrow Date *"
                      value={formData.borrowDate}
                      onChange={handleDateChange('borrowDate')}
                      renderInput={(params) => (
                        <TextField 
                          {...params} 
                          fullWidth 
                          margin="normal" 
                          required 
                          disabled={loading.form}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <EventIcon color="action" />
                              </InputAdornment>
                            ),
                          }}
                        />
                      )}
                    />
                  </LocalizationProvider>
                </Grid>
                
                <Grid item xs={12} sm={6} md={2}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Return Date"
                      value={formData.returnDate}
                      onChange={handleDateChange('returnDate')}
                      disabled={loading.form || !formData.returned}
                      renderInput={(params) => (
                        <TextField 
                          {...params} 
                          fullWidth 
                          margin="normal"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <EventAvailableIcon color={formData.returned ? "primary" : "action"} />
                              </InputAdornment>
                            ),
                          }}
                        />
                      )}
                    />
                  </LocalizationProvider>
                </Grid>
                
                <Grid item xs={12} sm={6} md={1} sx={{ display: 'flex', alignItems: 'center' }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.returned}
                        onChange={(e) => {
                          const isChecked = e.target.checked;
                          setFormData(prev => ({
                            ...prev,
                            returned: isChecked,
                            returnDate: isChecked ? new Date() : null
                          }));
                        }}
                        color="primary"
                        disabled={loading.form}
                      />
                    }
                    label="Returned"
                    labelPlacement="end"
                    sx={{ mt: 2 }}
                  />
                </Grid>
                
                <Grid item xs={12} sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                  {editingId && (
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={resetForm}
                      disabled={loading.form}
                      startIcon={<CloseIcon />}
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading.form}
                    startIcon={loading.form ? <CircularProgress size={20} /> : <SaveIcon />}
                    sx={{ minWidth: 120 }}
                  >
                    {loading.form ? 'Saving...' : 'Save'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Box>
        </Collapse>
      </StyledPaper>

      {/* Borrows List */}
      <StyledPaper>
        <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Borrow Records
          </Typography>
        </Box>
        
        {borrows.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <EventNoteIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="textSecondary">
              No borrow records found
            </Typography>
            <Button 
              variant="outlined" 
              color="primary" 
              startIcon={<RefreshIcon />}
              onClick={fetchBorrows}
              sx={{ mt: 2 }}
            >
              Refresh
            </Button>
          </Box>
        ) : (
          <StyledTableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Book</TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Borrow Date</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Return Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {borrows.map((borrow) => {
                  const isReturned = borrow.returned || borrow.returnDate;
                  const borrowDate = borrow.borrowDate || borrow.borrowedDate;
                  const returnDate = borrow.returnDate || borrow.returnedDate;
                  
                  return (
                    <StyledTableRow key={borrow.id}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <BookIcon color="action" sx={{ mr: 1 }} />
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {borrow.book?.title || 'Unknown Book'}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {borrow.book?.authorName || borrow.book?.author?.name || 'Unknown Author'}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <PersonIcon color="action" sx={{ mr: 1 }} />
                          <Box>
                            <Typography variant="body2">
                              {borrow.user?.fullName || borrow.user?.name || 'Unknown User'}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {borrow.user?.email || ''}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {borrowDate ? format(new Date(borrowDate), 'MMM d, yyyy') : '-'}
                      </TableCell>
                      <TableCell>
                        {borrow.dueDate ? format(new Date(borrow.dueDate), 'MMM d, yyyy') : '-'}
                      </TableCell>
                      <TableCell>
                        {returnDate ? format(new Date(returnDate), 'MMM d, yyyy') : '-'}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={isReturned ? 'Returned' : 'Borrowed'}
                          color={isReturned ? 'success' : 'warning'}
                          size="small"
                          icon={isReturned ? <CheckCircleIcon /> : <EventIcon />}
                          sx={{ minWidth: 100 }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                          {!isReturned && (
                            <Tooltip title="Mark as Returned">
                              <IconButton 
                                color="success"
                                onClick={() => handleReturnClick(borrow)}
                                disabled={loading[borrow.id]}
                                size="small"
                              >
                                {loading[borrow.id] && loading.action === 'return' ? (
                                  <CircularProgress size={24} />
                                ) : (
                                  <EventAvailableIcon />
                                )}
                              </IconButton>
                            </Tooltip>
                          )}
                          
                          {isReturned && (
                            <Tooltip title="Edit Return Date">
                              <IconButton 
                                color="primary"
                                onClick={() => handleEditReturnDate(borrow)}
                                disabled={loading[borrow.id]}
                                size="small"
                              >
                                <EditIcon />
                              </IconButton>
                            </Tooltip>
                          )}
                          
                          <Tooltip title="Delete Record">
                            <IconButton 
                              color="error"
                              onClick={() => handleDelete(borrow.id)}
                              disabled={loading[borrow.id]}
                              size="small"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </StyledTableRow>
                  );
                })}
              </TableBody>
            </Table>
          </StyledTableContainer>
        )}
      </StyledPaper>
      
      {/* Return Date Picker Dialog */}
      <Dialog 
        open={showDatePicker} 
        onClose={() => setShowDatePicker(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {isEditingReturnDate ? 'Update Return Date' : 'Select Return Date'}
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setShowDatePicker(false)}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, mb: 3 }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Return Date"
                value={returnDate}
                onChange={(newValue) => setReturnDate(newValue)}
                maxDate={new Date()}
                renderInput={(params) => (
                  <TextField 
                    {...params} 
                    fullWidth 
                    margin="normal"
                    required
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <InputAdornment position="start">
                          <EventAvailableIcon color="primary" />
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />
            </LocalizationProvider>
          </Box>
          
          {selectedBorrow && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>Borrow Details:</Typography>
              <Typography variant="body2">
                <strong>Book:</strong> {selectedBorrow.book?.title || 'Unknown'}<br />
                <strong>User:</strong> {selectedBorrow.user?.fullName || selectedBorrow.user?.name || 'Unknown'}<br />
                <strong>Borrowed on:</strong> {selectedBorrow.borrowDate ? format(new Date(selectedBorrow.borrowDate), 'MMM d, yyyy') : 'N/A'}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button 
            variant="outlined" 
            onClick={() => setShowDatePicker(false)}
            startIcon={<CloseIcon />}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleReturn}
            disabled={!returnDate}
            startIcon={loading[selectedBorrow?.id] ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
          >
            {loading[selectedBorrow?.id] ? 'Saving...' : isEditingReturnDate ? 'Update' : 'Confirm Return'}
          </Button>
        </DialogActions>
      </Dialog>
      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
          action={
            snackbar.action || (
              <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleCloseSnackbar}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Borrows;
