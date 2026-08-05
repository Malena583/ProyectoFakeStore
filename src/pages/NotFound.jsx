// src/pages/NotFound.jsx
import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center', py: 8 }}>
      <Box sx={{ mb: 2, fontSize: 80 }}>
        ⚠️
      </Box>
      <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
        404
      </Typography>
      <Typography variant="h5" color="text.secondary" gutterBottom>
        ¡Página no encontrada!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        La ruta a la que intentas acceder no existe, fue eliminada o cambió de dirección.
      </Typography>
      <Button 
        variant="contained" 
        color="primary" 
        component={Link} 
        to="/"
        size="large"
      >
        Volver al Inicio
      </Button>
    </Container>
  );
};