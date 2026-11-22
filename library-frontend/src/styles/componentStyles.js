import { styled } from '@mui/material/styles';
import { 
  TableRow, 
  TableCell, 
  Paper, 
  Button, 
  TextField, 
  Select,
  TableContainer,
  Box,
  Typography
} from '@mui/material';

// Table Container
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  flex: 1,
  borderRadius: '12px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.05)',
  backgroundColor: 'white',
  border: `1px solid ${theme.palette.grey[200]}`,
  display: 'flex',
  flexDirection: 'column',
  '& .MuiTable-root': {
    width: '100%',
    tableLayout: 'fixed',
  },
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
    position: 'sticky',
    top: 0,
    zIndex: 2,
    background: theme.palette.background.paper,
  },
  '& td': {
    color: theme.palette.text.secondary,
    fontSize: '0.95rem',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  '& tr:last-child td': {
    borderBottom: 'none',
  },
}));

// Paper/Card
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

// Buttons
const StyledButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  padding: '12px 28px',
  borderRadius: '12px',
  fontSize: '1rem',
  boxShadow: 'none',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    transform: 'translateY(-1px)',
  },
  '&.MuiButton-contained': {
    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    '&:hover': {
      background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
    },
  },
  '&.MuiButton-outlined': {
    border: '2px solid',
    '&:hover': {
      border: '2px solid',
    },
  },
}));

// Table Rows
const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(even)': {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  '&:nth-of-type(odd)': {
    backgroundColor: 'rgba(248, 249, 255, 0.5)',
  },
  '&:hover': {
    backgroundColor: theme.palette.primary.light + '1a !important',
    cursor: 'pointer',
    '& td': {
      color: theme.palette.primary.dark,
      transform: 'translateX(4px)',
      '&:first-of-type': {
        borderLeft: `4px solid ${theme.palette.primary.main}`,
      },
    },
  },
  '&.Mui-selected, &.Mui-selected:hover': {
    backgroundColor: theme.palette.primary.light + '33 !important',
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

// Form Fields
const StyledTextField = styled(TextField)(({ theme }) => ({
  width: '100%',
  marginBottom: '24px',
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'transparent',
    fontSize: '1.1rem',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: theme.palette.grey[300],
      transition: 'all 0.3s ease',
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.light,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.1)',
    },
  },
  '& .MuiInputLabel-root': {
    fontSize: '1rem',
    color: theme.palette.text.secondary,
    transform: 'translate(14px, 18px) scale(1)',
    '&.Mui-focused': {
      color: theme.palette.primary.main,
      transform: 'translate(14px, -9px) scale(0.85)',
    },
    '&.MuiFormLabel-filled': {
      transform: 'translate(14px, -9px) scale(0.85)',
    },
  },
  '& .MuiInputBase-input': {
    padding: '16.5px 14px',
    '&::placeholder': {
      opacity: 0.6,
      fontSize: '0.95rem',
    },
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  width: '100%',
  marginBottom: '24px',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.grey[300],
    borderRadius: '12px',
    transition: 'all 0.3s ease',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.light,
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
    boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.1)',
  },
  '& .MuiSelect-select': {
    padding: '16.5px 14px',
    fontSize: '1.1rem',
    display: 'flex',
    alignItems: 'center',
  },
  '& .MuiSelect-icon': {
    color: theme.palette.primary.main,
    right: '12px',
  },
}));

// Section Header
const SectionHeader = ({ title, icon: Icon }) => (
  <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
    <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
      <Box component="span" display="flex" alignItems="center" gap={1}>
        {Icon && <Icon fontSize="large" />}
        {title}
      </Box>
    </Typography>
  </Box>
);

export {
  StyledTableContainer,
  StyledPaper,
  StyledButton,
  StyledTableRow,
  StyledTextField,
  StyledSelect,
  SectionHeader
};
