import React from 'react';
import { Box } from '@mui/material';

const FallbackImage = ({ src, alt, fallbackText, ...props }) => {
  const [error, setError] = React.useState(false);

  if (error) {
    return (
      <Box
        {...props}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.paper',
          color: 'text.secondary',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          ...props.sx,
        }}
      >
        {fallbackText || alt || 'Image not found'}
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      onError={() => setError(true)}
      {...props}
      sx={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        ...props.sx,
      }}
    />
  );
};

export default FallbackImage;
