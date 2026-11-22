import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../context/apiConfig';
import { 
  Container, Typography, Box, TextField, Button, Paper, Table, 
  TableBody, TableCell, TableContainer, TableHead, TableRow, 
  IconButton, CircularProgress, Alert, Snackbar, Select, 
  MenuItem, FormControl, InputLabel, useTheme, useMediaQuery
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Book as BookIcon,
  Category as CategoryIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled Components
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  maxHeight: 'calc(100vh - 320px)',
  borderRadius: '12px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.05)',
  backgroundColor: 'white',
  border: `1px solid ${theme.palette.grey[200]}`,
  '&::-webkit-scrollbar': {
    width: '10px',
    height: '10px',
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: theme.palette.grey[100],
    borderRadius: '6px',
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: theme.palette.grey[400],
    borderRadius: '6px',
    border: '2px solid white',
    '&:hover': {
      backgroundColor: theme.palette.primary.main,
    },
  },
  '& th': {
    backgroundColor: theme.palette.grey[50],
    color: theme.palette.text.primary,
    fontWeight: 700,
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    borderBottom: `2px solid ${theme.palette.grey[200]}`,
  },
  '& td': {
    color: theme.palette.text.secondary,
    fontSize: '0.95rem',
  },
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
  overflow: 'hidden',
  marginBottom: theme.spacing(4),
  border: '1px solid rgba(0, 0, 0, 0.03)',
  background: 'transparent',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
  },
  '& .MuiCardHeader-root': {
    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    color: 'white',
    padding: '18px 24px',
    '& .MuiTypography-h5': {
      fontWeight: 700,
      letterSpacing: '0.3px',
      fontSize: '1.2rem',
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    },
    '& .MuiCardHeader-action': {
      margin: 0,
      alignSelf: 'center',
    },
  },
  '& .MuiCardContent-root': {
    padding: '24px',
    background: 'linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  padding: '12px 28px',
  borderRadius: '12px',
  fontSize: '1rem',
  boxShadow: 'none',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)',
  },
  '&.MuiButton-contained': {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    '&:hover': {
      background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
      boxShadow: '0 8px 20px ' + theme.palette.primary.light + '80',
    },
  },
  '&.MuiButton-outlined': {
    border: '2px solid ' + theme.palette.primary.main,
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.light + '1a',
      border: '2px solid ' + theme.palette.primary.dark,
      color: theme.palette.primary.dark,
    },
  },
  '&.MuiButton-text': {
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.light + '1a',
    },
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(even)': {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  '&:nth-of-type(odd)': {
    backgroundColor: 'rgba(248, 249, 255, 0.5)',
  },
  '&:hover': {
    backgroundColor: theme.palette.primary.light + '1a !important',
    '& td': {
      color: theme.palette.primary.dark,
      transform: 'translateX(4px)',
      '&:first-of-type': {
        borderLeft: `4px solid ${theme.palette.primary.main}`,
      },
    },
  },
  '&.Mui-selected': {
    backgroundColor: theme.palette.primary.light + '33 !important',
    '&:hover': {
      backgroundColor: theme.palette.primary.light + '4d !important',
    },
    '& td': {
      color: theme.palette.primary.dark,
      fontWeight: 600,
    },
  },
  '& td': {
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
    padding: '16px',
    fontSize: '0.95rem',
    '&:first-of-type': {
      borderLeft: '4px solid transparent',
      transition: 'all 0.3s ease',
    },
  },
  '& th': {
    backgroundColor: theme.palette.primary.main + '08',
    color: theme.palette.primary.dark,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontSize: '0.8rem',
    borderBottom: `2px solid ${theme.palette.primary.main}20`,
    padding: '12px 16px',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  width: '100%',
  marginBottom: '24px',
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'transparent',
    fontSize: '1.1rem',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '&:hover fieldset': {
      borderColor: theme.palette.primary.light,
      boxShadow: '0 0 0 3px ' + theme.palette.primary.light + '33',
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: '2px',
      boxShadow: '0 0 0 3px ' + theme.palette.primary.light + '33',
    },
    '&.Mui-error': {
      backgroundColor: 'white',
    },
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary,
    fontSize: '1.1rem',
    marginBottom: '8px',
    position: 'relative',
    transform: 'none',
    '&.MuiInputLabel-shrink': {
      transform: 'none',
      color: theme.palette.primary.main,
    },
    '&.Mui-focused': {
      color: theme.palette.primary.main,
      fontWeight: 600,
    },
  },
  '& .MuiInputBase-input': {
    backgroundColor: 'white',
    color: theme.palette.text.primary,
    fontSize: '1.1rem',
    padding: '14px 16px',
    height: 'auto',
    '&::placeholder': {
      color: theme.palette.text.disabled,
      opacity: 1,
      fontSize: '1rem',
    },
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.grey[300],
    borderWidth: '1.5px',
  },
  '& .MuiSvgIcon-root': {
    fontSize: '1.5rem',
    marginRight: '12px',
    color: theme.palette.primary.main,
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  width: '100%',
  marginBottom: '24px',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.grey[300],
    borderWidth: '1.5px',
    borderRadius: '12px',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.light,
    boxShadow: '0 0 0 3px ' + theme.palette.primary.light + '33',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
    borderWidth: '2px',
    boxShadow: '0 0 0 3px ' + theme.palette.primary.light + '33',
  },
  '& .MuiSelect-select': {
    backgroundColor: 'transparent',
    color: theme.palette.text.primary,
    padding: '14px 16px',
    fontSize: '1.1rem',
    display: 'flex',
    alignItems: 'center',
    minHeight: 'auto',
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary,
    fontSize: '1.1rem',
    marginBottom: '8px',
    position: 'relative',
    transform: 'none',
    '&.MuiInputLabel-shrink': {
      transform: 'none',
      color: theme.palette.primary.main,
    },
    '&.Mui-focused': {
      color: theme.palette.primary.main,
      fontWeight: 600,
    },
  },
  '&.MuiOutlinedInput-root': {
    backgroundColor: 'white',
    fontSize: '1.1rem',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.light,
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.main,
    },
  },
  '& .MuiSvgIcon-root': {
    fontSize: '1.5rem',
    marginRight: '12px',
    color: theme.palette.primary.main,
  },
  '& .MuiSelect-icon': {
    fontSize: '1.8rem',
    right: '12px',
    color: theme.palette.primary.main,
  },
  '& .MuiMenuItem-root': {
    padding: '10px 16px',
    '&:hover': {
      backgroundColor: theme.palette.primary.light + '1a',
    },
    '&.Mui-selected': {
      backgroundColor: theme.palette.primary.light + '33',
      '&:hover': {
        backgroundColor: theme.palette.primary.light + '4d',
      },
    },
  },
}));



const Books = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [title, setTitle] = useState("");
  const [bookCategory, setBookCategory] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [editingBookId, setEditingBookId] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState({
    books: true,
    authors: true,
    form: false,
  });

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  const fetchBooks = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/books`, getAuthHeaders());
      setBooks(response.data);
    } catch (err) {
      setError(t("books.error_fetch"));
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setLoading((prev) => ({ ...prev, books: false }));
    }
  }, [t]);

  const fetchAuthors = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/authors`, getAuthHeaders());
      // Handle both response formats: direct array or object with 'authors' key
      const authorsData = Array.isArray(response.data) 
        ? response.data 
        : response.data.authors || [];
      setAuthors(authorsData);
    } catch (err) {
      console.error('Error fetching authors:', err);
      setError(t("authors.error_fetch"));
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setLoading((prev) => ({ ...prev, authors: false }));
    }
  }, [t]);

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, [fetchBooks, fetchAuthors]);

  const resetForm = () => {
    setTitle("");
    setBookCategory("");
    setAuthorId("");
    setEditingBookId(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading((prev) => ({ ...prev, form: true }));
    setError(null);
    setSuccess(null);

    const bookData = {
      title,
      bookCategory,
      authorId,
    };

    try {
      if (editingBookId) {
        await axios.put(`${API_BASE_URL}/api/books/${editingBookId}`, bookData, getAuthHeaders());
        setSuccess("Book updated successfully");
      } else {
        await axios.post(`${API_BASE_URL}/api/books`, bookData, getAuthHeaders());
        setSuccess("Book added successfully");
      }
      fetchBooks();
      resetForm();
    } catch (err) {
      setError(
        editingBookId ? t("books.error_update") : t("books.error_add")
      );
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setLoading((prev) => ({ ...prev, form: false }));
    }
  };

  const handleEdit = (book) => {
    setTitle(book.title);
    setBookCategory(book.bookCategory);
    setAuthorId(book.authorId);
    setEditingBookId(book.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm(t("books.confirm_delete"))) {
      try {
        await axios.delete(`${API_BASE_URL}/api/books/${id}`, getAuthHeaders());
        setSuccess("Book deleted successfully");
        fetchBooks();
      } catch (err) {
        setError(t("books.error_delete"));
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
      }
    }
  };

  if (loading.books || loading.authors) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  return (
    <Container maxWidth={false} sx={{ py: 4, px: { xs: 2, sm: 3 } }}>
      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
          <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
            <Box component="span" display="flex" alignItems="center" gap={1}>
              <BookIcon fontSize="large" />
              Books Management
            </Box>
          </Typography>
        </Box>
      
        <Snackbar
          open={!!error}
          autoHideDuration={6000}
          onClose={() => setError(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert 
            severity="error" 
            onClose={() => setError(null)}
            sx={{ width: '100%' }}
          >
            {error}
          </Alert>
        </Snackbar>
        
        <Snackbar
          open={!!success}
          autoHideDuration={4000}
          onClose={() => setSuccess(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert 
            severity="success" 
            onClose={() => setSuccess(null)}
            sx={{ width: '100%' }}
          >
            {success}
          </Alert>
        </Snackbar>
      </Box>
      
      <Box display="flex" flexDirection={{ xs: 'column', lg: 'row' }} gap={3}>
        <Box flex={{ xs: '1 1 100%', lg: '0 0 400px' }}>
          <StyledPaper elevation={0} sx={{ 
            background: 'transparent',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          }}>
            <Box sx={{ 
              p: 2, 
              background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
              color: 'white',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              '& .MuiTypography-h6': {
                color: 'white',
                fontWeight: '600',
                letterSpacing: '0.5px'
              }
            }}>
              <Typography variant="h6">
                {editingBookId ? 'Edit Book' : 'Add New Book'}
              </Typography>
            </Box>
            <Box sx={{ p: 3 }}>
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Box display="flex" flexDirection="column" gap={3}>
                  <FormControl fullWidth variant="outlined" size="medium">
                    <Typography variant="subtitle1" component="label" htmlFor="book-title" sx={{ 
                      display: 'block', 
                      mb: 1, 
                      color: 'text.primary',
                      fontWeight: 600 
                    }}>
                      Book Title <span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <StyledTextField
                      id="book-title"
                      variant="outlined"
                      size="medium"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter book title"
                      required
                      InputProps={{
                        startAdornment: <BookIcon color="action" sx={{ mr: 1.5 }} />,
                      }}
                    />
                  </FormControl>
                  
                  <FormControl fullWidth variant="outlined" size="medium">
                    <Typography variant="subtitle1" component="label" htmlFor="book-category" sx={{ 
                      display: 'block', 
                      mb: 1, 
                      color: 'text.primary',
                      fontWeight: 600 
                    }}>
                      Book Category <span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <StyledTextField
                      id="book-category"
                      variant="outlined"
                      size="medium"
                      value={bookCategory}
                      onChange={(e) => setBookCategory(e.target.value)}
                      placeholder="Enter book category"
                      required
                      InputProps={{
                        startAdornment: <CategoryIcon color="action" sx={{ mr: 1.5 }} />,
                      }}
                    />
                  </FormControl>
                  
                  <FormControl fullWidth variant="outlined" size="medium" required>
                    <Typography variant="subtitle1" component="label" htmlFor="author-select" sx={{ 
                      display: 'block', 
                      mb: 1, 
                      color: 'text.primary',
                      fontWeight: 600 
                    }}>
                      Select Author <span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <StyledSelect
                      id="author-select"
                      value={authorId}
                      onChange={(e) => setAuthorId(e.target.value)}
                      startAdornment={
                        <Box sx={{ ml: 1.5, display: 'flex', alignItems: 'center' }}>
                          <PersonIcon color="action" />
                        </Box>
                      }
                    >
                      {authors.map((author) => (
                        <MenuItem key={author.id} value={author.id}>
                          {author.name}
                        </MenuItem>
                      ))}
                    </StyledSelect>
                  </FormControl>
                </Box>
                
                <Box display="flex" gap={1} mt={1}>
                  <StyledButton
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="small"
                    disabled={!title.trim() || !bookCategory.trim() || !authorId || loading.form}
                    startIcon={loading.form ? <CircularProgress size={16} color="inherit" /> : <AddIcon />}
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.8rem',
                      py: 0.5,
                      px: 1.5,
                      '& .MuiSvgIcon-root': {
                        fontSize: '1rem',
                      },
                    }}
                  >
                    {editingBookId ? 'Update' : 'Add Book'}
                  </StyledButton>
                  
                  {editingBookId && (
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={resetForm}
                      disabled={loading.form}
                      startIcon={<CloseIcon />}
                      sx={{
                        textTransform: 'none',
                        fontSize: '0.8rem',
                        py: 0.5,
                        px: 1.5,
                        color: '#1A365D',
                        borderColor: '#1A365D',
                        '&:hover': {
                          borderColor: '#152B4D',
                          backgroundColor: 'rgba(26, 54, 93, 0.04)',
                        },
                        '& .MuiSvgIcon-root': {
                          fontSize: '1rem',
                        },
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </Box>
              </Box>
            </Box>
          </StyledPaper>
        </Box>

        <Box flex="1" minWidth={0}>
          <StyledPaper elevation={0}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h6" color="primary" fontWeight="600">
                Books List
              </Typography>
            </Box>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ 
                    bgcolor: 'primary.main',
                    '& th': {
                      color: 'white',
                      fontWeight: '600',
                      borderBottom: 'none',
                      fontSize: '0.875rem',
                      py: 1.5
                    }
                  }}>
                    <TableCell>ID</TableCell>
                    <TableCell>Book Title</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Author</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {books.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                        <Typography variant="body1" color="textSecondary">
                          No books found. Add your first book to get started.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    books.map((book) => (
                      <StyledTableRow key={book.id} hover>
                        <TableCell>{book.id}</TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <BookIcon color="action" fontSize="small" />
                            <Typography variant="body2" noWrap>
                              {book.title}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <CategoryIcon color="action" fontSize="small" />
                            <Typography variant="body2">
                              {book.bookCategory}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <PersonIcon color="action" fontSize="small" />
                            <Typography variant="body2">
                              {authors.find((a) => a.id === book.authorId)?.name || 'Unknown Author'}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Box display="flex" gap={1} justifyContent="flex-end">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => handleEdit(book)}
                              sx={{
                                padding: '4px',
                                '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.1)' },
                              }}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDelete(book.id)}
                              sx={{
                                padding: '4px',
                                '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.1)' },
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </StyledTableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </StyledPaper>
        </Box>
      </Box>
    </Container>
  );
};

export default Books;
