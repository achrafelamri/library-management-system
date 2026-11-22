import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../context/apiConfig';
import {
  Container, Typography, Box, TextField, Button, Paper, Table, 
  TableBody, TableCell, TableContainer, TableHead, TableRow, 
  IconButton, CircularProgress, Alert, Snackbar, useTheme,
  useMediaQuery, Tooltip, Card, CardHeader, CardContent
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Add as AddIcon,
  Person as PersonIcon,
  Close as CloseIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import {
  StyledTableContainer,
  StyledPaper,
  StyledButton,
  StyledTableRow,
  StyledTextField,
  StyledSelect,
  SectionHeader
} from '../styles/componentStyles';

const Authors = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // State management
  const [authors, setAuthors] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState({
    authors: true,
    form: false,
  });
  
  // Form state
  const [formExpanded, setFormExpanded] = useState(true);
  
  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Get auth headers with token
  const getAuthHeaders = useCallback(() => {
    const token = localStorage.getItem('token');
    return {
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };
  }, []);

  // Fetch all authors from API
  const fetchAuthors = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, authors: true }));
      
      const response = await axios.get(
        `${API_BASE_URL}/api/authors`,
        getAuthHeaders()
      );
      
      console.log('Authors API Response:', {
        status: response.status,
        data: response.data,
        count: response.data?.authors?.length || 0
      });
      
      // Handle the response
      if (response.data && response.data.authors) {
        setAuthors(response.data.authors);
      } else {
        setAuthors([]);
        console.warn('Unexpected response format:', response.data);
      }
    } catch (err) {
      console.error('Error fetching authors:', err);
      setSnackbar({
        open: true,
        message: 'Failed to fetch authors. Please try again.',
        severity: 'error'
      });
      setAuthors([]); // Ensure authors is always an array
    } finally {
      setLoading(prev => ({ ...prev, authors: false }));
    }
  }, [getAuthHeaders]);

  // Initial data fetch
  useEffect(() => {
    fetchAuthors();
  }, [fetchAuthors]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setSnackbar({
        open: true,
        message: 'Author name is required',
        severity: 'error'
      });
      return;
    }

    try {
      setLoading(prev => ({ ...prev, form: true }));
      
      if (editingId) {
        await axios.put(
          `${API_BASE_URL}/api/authors/${editingId}`,
          { name },
          getAuthHeaders()
        );
        setSnackbar({
          open: true,
          message: 'Author updated successfully',
          severity: 'success'
        });
      } else {
        await axios.post(
          `${API_BASE_URL}/api/authors`,
          { name },
          getAuthHeaders()
        );
        setSnackbar({
          open: true,
          message: 'Author added successfully',
          severity: 'success'
        });
      }
      
      await fetchAuthors();
      resetForm();
      
    } catch (err) {
      console.error('Error saving author:', err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || (editingId ? 'Failed to update author' : 'Failed to add author'),
        severity: 'error'
      });
    } finally {
      setLoading(prev => ({ ...prev, form: false }));
    }
  };

  // Reset form fields
  const resetForm = () => {
    setName('');
    setEditingId(null);
    setError(null);
    setSuccess(null);
  };

  // Handle edit action
  const handleEdit = (author) => {
    setEditingId(author.id || author.authorId);
    setName(author.name);
    setFormExpanded(true);
    
    // Scroll to form on mobile
    if (isMobile) {
      setTimeout(() => {
        const formElement = document.getElementById('author-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Handle delete action
  const handleDelete = async (author) => {
    if (!author || (!author.id && !author.authorId)) {
      console.error('Cannot delete: Author ID is undefined', author);
      setSnackbar({
        open: true,
        message: 'Invalid author ID',
        severity: 'error'
      });
      return;
    }
    
    const authorId = author.id || author.authorId;
    
    if (!window.confirm(`Are you sure you want to delete "${author.name}"?`)) {
      return;
    }

    try {
      setLoading(prev => ({ ...prev, form: true }));
      
      await axios.delete(
        `${API_BASE_URL}/api/authors/${authorId}`, 
        getAuthHeaders()
      );
      
      setSnackbar({
        open: true,
        message: 'Author deleted successfully',
        severity: 'success'
      });
      
      await fetchAuthors();
      
    } catch (err) {
      console.error('Error deleting author:', err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to delete author',
        severity: 'error'
      });
    } finally {
      setLoading(prev => ({ ...prev, form: false }));
    }
  };
  
  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  // Loading state
  if (loading.authors && authors.length === 0) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="60vh"
      >
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  return (
    <Container 
      maxWidth="lg"
      sx={{ 
        py: 4, 
        px: { xs: 2, sm: 3 },
        display: 'flex',
        flexDirection: 'column',
        minHeight: 'calc(100vh - 64px)' // Adjust based on your header height
      }}
    >
      {/* Page Header */}
      <SectionHeader 
        title="Authors Management" 
        subtitle="Manage authors in your library" 
        icon={PersonIcon} 
      />
      
      {/* Main Content */}
      <Box 
        display="flex" 
        flexDirection={{ xs: 'column', lg: 'row' }} 
        gap={3}
        mt={3}
        flex={1}
      >
        {/* Add/Edit Author Form */}
        <Box 
          flex={{ xs: '1 1 100%', lg: '0 0 400px' }}
          id="author-form"
        >
          <StyledPaper>
            <CardHeader
              title={
                <Box display="flex" alignItems="center">
                  <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Add New Author</Typography>
                </Box>
              }
              sx={{
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                color: 'white',
                cursor: 'pointer',
                '& .MuiCardHeader-action': {
                  margin: 0
                }
              }}
              onClick={() => isMobile && setFormExpanded(!formExpanded)}
              action={
                <IconButton onClick={() => setFormExpanded(!formExpanded)} sx={{ color: 'white' }}>
                  {formExpanded ? <CloseIcon /> : <AddIcon />}
                </IconButton>
              }
            />
            
            {formExpanded && (
              <CardContent>
                <Box 
                  component="form" 
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <StyledTextField
                    label="Author Name"
                    variant="outlined"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter author name"
                    required
                    fullWidth
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <PersonIcon 
                          sx={{ 
                            color: 'action.active', 
                            mr: 1, 
                            my: 0.5 
                          }} 
                        />
                      ),
                    }}
                  />
                  
                  <Box display="flex" gap={2} mt={3}>
                    <StyledButton
                      type="submit"
                      variant="contained"
                      startIcon={editingId ? <EditIcon /> : <AddIcon />}
                      disabled={loading.form || !name.trim()}
                      fullWidth
                    >
                      {loading.form ? 'Processing...' : 
                       editingId ? 'Update Author' : 'Add Author'}
                    </StyledButton>
                    
                    {editingId && (
                      <StyledButton
                        variant="outlined"
                        onClick={resetForm}
                        disabled={loading.form}
                        fullWidth
                      >
                        Cancel
                      </StyledButton>
                    )}
                  </Box>
                </Box>
              </CardContent>
            )}
          </StyledPaper>
        </Box>
        
        {/* List Section */}
        <Box flex={2} minWidth={0} display="flex" flexDirection="column">
          <StyledPaper sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            flex: 1
          }}>
            <CardHeader 
              title={
                <Box display="flex" alignItems="center">
                  <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Authors List</Typography>
                </Box>
              }
              titleTypographyProps={{ variant: 'h6' }}
              sx={{
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                color: 'white',
                '& .MuiCardHeader-action': {
                  margin: 0
                }
              }}
              action={
                <Tooltip title="Refresh List">
                  <IconButton onClick={fetchAuthors} disabled={loading.authors} sx={{ color: 'white' }}>
                    {loading.authors ? <CircularProgress size={24} color="inherit" /> : <RefreshIcon />}
                  </IconButton>
                </Tooltip>
              }
            />
            
            <Box>
              <TableContainer>
                <Table stickyHeader aria-label="authors table" size="small" sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: '70%' }}>Name</TableCell>
                      <TableCell align="right" sx={{ width: '30%' }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody sx={{ flex: 1, display: 'block', overflowY: 'auto' }}>
                    {authors.length > 0 ? (
                      authors.map((author) => (
                        <TableRow 
                          key={author.id || author.authorId}
                          hover
                          sx={{ 
                            display: 'table',
                            width: '100%',
                            '&:last-child td, &:last-child th': { border: 0 }
                          }}
                        >
                          <TableCell component="th" scope="row" sx={{ width: '70%' }}>
                            <Box display="flex" alignItems="center" gap={1.5}>
                              <PersonIcon color="action" fontSize="small" />
                              <Typography variant="body1" noWrap>
                                {author.name}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right" sx={{ width: '30%' }}>
                            <Box display="flex" justifyContent="flex-end" gap={1}>
                              <Tooltip title="Edit">
                                <IconButton 
                                  onClick={() => handleEdit(author)}
                                  color="primary"
                                  size="small"
                                  disabled={loading.form}
                                >
                                  <EditIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              
                              <Tooltip title="Delete">
                                <IconButton 
                                  onClick={() => handleDelete(author)}
                                  color="error"
                                  size="small"
                                  disabled={loading.form}
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow sx={{ display: 'table', width: '100%' }}>
                        <TableCell colSpan={2} align="center" sx={{ py: 4 }}>
                          <Box textAlign="center" py={2}>
                            <PersonIcon 
                              color="disabled" 
                              sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} 
                            />
                            <Typography variant="subtitle1" color="textSecondary">
                              No authors found
                            </Typography>
                            <Typography variant="body2" color="textSecondary" mt={1}>
                              Add a new author to get started
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </StyledPaper>
        </Box>
      </Box>
      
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
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Authors;
