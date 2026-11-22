import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../context/apiConfig';
import { 
  Container, Typography, Box, TextField, Button, Paper, Table, 
  TableBody, TableCell, TableContainer, TableHead, TableRow, 
  IconButton, CircularProgress, Alert, Snackbar, useTheme,
  useMediaQuery, Tooltip, Card, CardHeader, CardContent, InputAdornment
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Add as AddIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Lock as LockIcon,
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

const Users = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // State management
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState({
    users: true,
    form: false,
  });
  const [formExpanded, setFormExpanded] = useState(true);
  
  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });
  
  // Form state
  const [editingUserId, setEditingUserId] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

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

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, users: true }));
      const response = await axios.get(`${API_BASE_URL}/api/users`, getAuthHeaders());
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setSnackbar({
        open: true,
        message: 'Failed to fetch users. Please try again.',
        severity: 'error'
      });
    } finally {
      setLoading(prev => ({ ...prev, users: false }));
    }
  }, [getAuthHeaders]);

  // Initial data fetch
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reset form fields
  const resetForm = () => {
    setEmail('');
    setFullName('');
    setPassword('');
    setEditingUserId(null);
    setError(null);
    setSuccess(null);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim() || !fullName.trim()) {
      setSnackbar({
        open: true,
        message: 'Full name and email are required',
        severity: 'error'
      });
      return;
    }

    if (!editingUserId && !password.trim()) {
      setSnackbar({
        open: true,
        message: 'Password is required for new users',
        severity: 'error'
      });
      return;
    }

    try {
      setLoading(prev => ({ ...prev, form: true }));
      
      if (editingUserId) {
        // Update existing user
        const updatedUser = { email, fullName };
        if (password.trim()) updatedUser.password = password;

        await axios.put(
          `${API_BASE_URL}/api/users/${editingUserId}`,
          updatedUser,
          getAuthHeaders()
        );
        
        setSnackbar({
          open: true,
          message: 'User updated successfully',
          severity: 'success'
        });
      } else {
        // Create new user
        await axios.post(
          `${API_BASE_URL}/api/users`,
          { email, fullName, password },
          getAuthHeaders()
        );
        
        setSnackbar({
          open: true,
          message: 'User added successfully',
          severity: 'success'
        });
      }
      
      await fetchUsers();
      resetForm();
      
    } catch (err) {
      console.error('Error saving user:', err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 
               (editingUserId ? 'Failed to update user' : 'Failed to add user'),
        severity: 'error'
      });
    } finally {
      setLoading(prev => ({ ...prev, form: false }));
    }
  };

  // Handle edit action
  const handleEdit = (user) => {
    setEditingUserId(user.id);
    setFullName(user.fullName);
    setEmail(user.email);
    setPassword(''); // Clear password field for security
    setFormExpanded(true);
    
    // Scroll to form on mobile
    if (isMobile) {
      setTimeout(() => {
        const formElement = document.getElementById('user-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Handle delete action
  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      setLoading(prev => ({ ...prev, form: true }));
      
      await axios.delete(
        `${API_BASE_URL}/api/users/${userId}`, 
        getAuthHeaders()
      );
      
      setSnackbar({
        open: true,
        message: 'User deleted successfully',
        severity: 'success'
      });
      
      await fetchUsers();
      
    } catch (err) {
      console.error('Error deleting user:', err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to delete user',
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
  if (loading.users && users.length === 0) {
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
    <Container maxWidth={false} sx={{ py: 4, px: { xs: 2, sm: 3 } }}>
      {/* Page Header */}
      <SectionHeader 
        title="Users Management" 
        subtitle="Manage user accounts and permissions" 
        icon={PersonIcon} 
      />
      
      {/* Main Content */}
      <Box 
        display="flex" 
        flexDirection={{ xs: 'column', lg: 'row' }} 
        gap={3}
        mt={3}
      >
        {/* Add/Edit User Form */}
        <Box 
          flex={{ xs: '1 1 100%', lg: '0 0 450px' }}
          id="user-form"
        >
          <StyledPaper elevation={0}>
            <CardHeader
              title={
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: 'white' }}>
                    {editingUserId ? 'Edit User' : 'Add New User'}
                  </Typography>
                  {!isMobile && (
                    <IconButton 
                      size="small" 
                      onClick={() => setFormExpanded(!formExpanded)}
                      sx={{ color: 'white' }}
                    >
                      {formExpanded ? <CloseIcon /> : <AddIcon />}
                    </IconButton>
                  )}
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
            />
            
            {formExpanded && (
              <CardContent>
                <Box 
                  component="form" 
                  onSubmit={handleSubmit}
                  noValidate
                  sx={{ '& .MuiFormControl-root': { mb: 2 } }}
                >
                  <StyledTextField
                    label="Full Name"
                    variant="outlined"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    required
                    fullWidth
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <StyledTextField
                    label="Email Address"
                    variant="outlined"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    required
                    fullWidth
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <StyledTextField
                    label={editingUserId ? 'New Password' : 'Password'}
                    variant="outlined"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={editingUserId ? 'Leave blank to keep current' : 'Enter password'}
                    required={!editingUserId}
                    fullWidth
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    helperText={editingUserId 
                      ? 'Leave blank to keep current password' 
                      : 'Password must be at least 6 characters'}
                  />
                  
                  <Box display="flex" gap={2} mt={3}>
                    <StyledButton
                      type="submit"
                      variant="contained"
                      startIcon={editingUserId ? <EditIcon /> : <AddIcon />}
                      disabled={loading.form || !email || !fullName || (!editingUserId && !password)}
                      fullWidth
                    >
                      {loading.form ? 'Processing...' : 
                       editingUserId ? 'Update User' : 'Add User'}
                    </StyledButton>
                    
                    {(editingUserId || isMobile) && (
                      <StyledButton
                        type="button"
                        variant="outlined"
                        onClick={resetForm}
                        disabled={loading.form}
                        startIcon={<CloseIcon />}
                      >
                        {editingUserId ? 'Cancel' : 'Clear'}
                      </StyledButton>
                    )}
                  </Box>
                </Box>
              </CardContent>
            )}
          </StyledPaper>
          
          {/* Stats Card */}
          <Box mt={3}>
            <StyledPaper>
              <CardContent>
                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                  Total Users
                </Typography>
                <Typography variant="h4" color="primary">
                  {users.length}
                </Typography>
              </CardContent>
            </StyledPaper>
          </Box>
        </Box>
        
        {/* Users List */}
        <Box flex={1}>
          <StyledPaper>
            <CardHeader
              title={
                <Typography variant="h6" sx={{ color: 'white' }}>
                  Users List
                </Typography>
              }
              sx={{
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                color: 'white',
              }}
              action={
                <Tooltip title="Refresh">
                  <IconButton 
                    size="small" 
                    onClick={fetchUsers}
                    disabled={loading.users}
                    sx={{ color: 'white' }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              }
            />
            
            <StyledTableContainer>
              <Table stickyHeader aria-label="users table">
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Full Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.length > 0 ? (
                    users.map((user) => (
                      <StyledTableRow 
                        key={user.id}
                        hover
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                      >
                        <TableCell>{user.id}</TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1.5}>
                            <PersonIcon color="action" fontSize="small" />
                            <Typography variant="body1">
                              {user.fullName}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell align="right">
                          <Tooltip title="Edit">
                            <IconButton 
                              onClick={() => handleEdit(user)}
                              color="primary"
                              size="small"
                              sx={{ mr: 1 }}
                              disabled={loading.form}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          
                          <Tooltip title="Delete">
                            <IconButton 
                              onClick={() => handleDelete(user.id)}
                              color="error"
                              size="small"
                              disabled={loading.form}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </StyledTableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                        <Box textAlign="center" py={2}>
                          <PersonIcon 
                            color="disabled" 
                            sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} 
                          />
                          <Typography variant="subtitle1" color="textSecondary">
                            No users found
                          </Typography>
                          <Typography variant="body2" color="textSecondary" mt={1}>
                            Add a new user to get started
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </StyledTableContainer>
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
}

export default Users;
