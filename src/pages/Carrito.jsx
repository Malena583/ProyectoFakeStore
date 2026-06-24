// src/pages/Carrito.jsx
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { 
  Container, Typography, Box, Card, Grid, 
  Button, IconButton, Divider, Alert 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// Importamos el contexto del carrito
import { CartContext } from '../contexts/CartContext';

export const Carrito = () => {
  const { carrito, eliminarProducto, vaciarCarrito, total } = useContext(CartContext);

  // Si el carrito está vacío, mostramos una vista alternativa de aviso
  if (carrito.length === 0) {
    return (
      <Container maxWidth="md" sx={{ mt: 5, textAlign: 'center' }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          Tu carrito de compras está actualmente vacío.
        </Alert>
        <Button 
          variant="contained" 
          color="primary" 
          component={Link} 
          to="/productos"
          startIcon={<ShoppingBagIcon />}
        >
          Ir a la tienda a buscar productos
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom sx={{ mb: 4 }}>
        Tu Carrito de Compras 🛒
      </Typography>

      <Grid container spacing={4}>
        {/* Columna Izquierda: Lista de productos */}
        <Grid item xs={12} md={8}>
          {carrito.map((item) => (
            <Card key={item.id} sx={{ display: 'flex', p: 2, mb: 2, alignItems: 'center' }}>
              {/* Imagen del producto */}
              <Box 
                component="img"
                sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, mr: 2 }}
                src={item.images?.[0] || 'https://via.placeholder.com/80'}
                alt={item.title}
              />

              {/* Información del producto */}
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold" noWrap sx={{ maxWidth: 220 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Precio unitario: ${item.price}
                </Typography>
                <Typography variant="body2" fontWeight="medium">
                  Cantidad: {item.cantidad}
                </Typography>
              </Box>

              {/* Subtotal e Icono de borrar */}
              <Box sx={{ textAlign: 'right', ml: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" color="primary">
                  ${item.price * item.cantidad}
                </Typography>
                <IconButton 
                  color="error" 
                  onClick={() => eliminarProducto(item.id)}
                  aria-label="eliminar producto"
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Card>
          ))}

          {/* Botón para vaciar todo el carrito */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Button 
              variant="outlined" 
              startIcon={<ArrowBackIcon />} 
              component={Link} 
              to="/productos"
            >
              Seguir Comprando
            </Button>
            <Button 
              variant="outlined" 
              color="error" 
              onClick={vaciarCarrito}
            >
              Vaciar Carrito
            </Button>
          </Box>
        </Grid>

        {/* Columna Derecha: Resumen de la orden de compra */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, bgcolor: 'background.paper', boxShadow: 1 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Resumen del Pedido
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body1" color="text.secondary">
                Productos:
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {carrito.reduce((acc, item) => acc + item.cantidad, 0)} uds.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Typography variant="h6" fontWeight="bold">
                Total:
              </Typography>
              <Typography variant="h6" fontWeight="bold" color="primary">
                ${total}
              </Typography>
            </Box>

            {/* Simulación de checkout final */}
            <Button 
              variant="contained" 
              color="success" 
              fullWidth 
              size="large"
              onClick={() => alert('¡Gracias por tu compra simulada! Tu orden ha sido procesada con éxito.')}
            >
              Finalizar Compra
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};