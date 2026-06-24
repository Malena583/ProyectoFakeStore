// src/pages/Perfil.jsx
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Container, Typography, Box, Card, CardContent, Avatar, Button, Alert, Divider, Chip } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

// Importamos los dos contextos que utilizaremos
import { UserContext } from '../contexts/UserContext';
import { CartContext } from '../contexts/CartContext';

export const Perfil = () => {
  const { usuario, logout } = useContext(UserContext);
  const { carrito } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculamos el total de ítems en el carrito para mostrar en el resumen
  const cantidadItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  // CASO A: Si el usuario no está logueado, protegemos la vista
  if (!usuario) {
    return (
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Alert severity="warning" sx={{ mb: 3 }}>
          No has iniciado sesión. Debes estar autenticado para ver tu perfil.
        </Alert>
        <Card sx={{ textAlign: 'center', p: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              ¿Ya tienes una cuenta?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Inicia sesión para ver tus datos personales y gestionar tus compras.
            </Typography>
            <Button 
              variant="contained" 
              color="primary" 
              component={Link} 
              to="/login"
            >
              Ir al Login
            </Button>
          </CardContent>
        </Card>
      </Container>
    );
  }

  // CASO B: Si el usuario está autenticado, mostramos su panel de perfil
  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Card sx={{ p: 2, boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Avatar con la inicial del nombre del usuario */}
          <Avatar 
            sx={{ bgcolor: 'primary.main', width: 80, height: 80, mb: 2, fontSize: '2.5rem' }}
          >
            {usuario.nombre.charAt(0).toUpperCase()}
          </Avatar>

          <Typography variant="h5" component="h1" fontWeight="bold" gutterBottom>
            {usuario.nombre}
          </Typography>
          
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {usuario.email}
          </Typography>

          <Chip 
            label="Cliente Verificado" 
            color="success" 
            size="small" 
            sx={{ mt: 1, mb: 3 }} 
          />

          <Divider sx={{ width: '100%', my: 2 }} />

          {/* Información del Estado de Compra */}
          <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, my: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ShoppingCartIcon color="action" />
              <Typography variant="body1">Productos en tu carrito:</Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="primary">
              {cantidadItems} {cantidadItems === 1 ? 'unidad' : 'unidades'}
            </Typography>
          </Box>

          <Divider sx={{ width: '100%', my: 2 }} />

          {/* Acciones del Perfil */}
          <Box sx={{ display: 'flex', gap: 2, width: '100%', mt: 2 }}>
            <Button 
              variant="outlined" 
              fullWidth 
              component={Link} 
              to="/carrito"
            >
              Ver mi carrito
            </Button>
            <Button 
              variant="contained" 
              color="error" 
              fullWidth 
              startIcon={<ExitToAppIcon />}
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Cerrar Sesión
            </Button>
          </Box>

        </CardContent>
      </Card>
    </Container>
  );
};