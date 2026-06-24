// src/pages/DetalleProducto.jsx
import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Typography, Button, Box, CircularProgress, Alert, Chip } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

// Importamos el servicio de API y el contexto del carrito
import { fetchProductById } from '../services/api';
import { CartContext } from '../contexts/CartContext';

export const DetalleProducto = () => {
  const { id } = useParams(); // Captura el :id de la URL
  const navigate = useNavigate();
  const { agregarProducto } = useContext(CartContext);

  // Estados locales para la petición individual (useEffect)
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProductDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Llamada al servicio con el id de la URL
        const data = await fetchProductById(id);
        setProducto(data);
      } catch (err) {
        setError(err.message || 'No se pudo cargar la información del producto.');
      } finally {
        setLoading(false);
      }
    };

    getProductDetail();
  }, [id]); // Si el ID cambia por alguna razón, se vuelve a ejecutar

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      {/* Botón para volver atrás */}
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={() => navigate(-1)} 
        sx={{ mb: 3 }}
      >
        Volver
      </Button>

      {/* Manejo de estados de carga y error */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
          <CircularProgress size={50} />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ my: 2 }}>
          {error}
        </Alert>
      )}

      {/* Renderizado del detalle del producto */}
      {!loading && !error && producto && (
        <Grid container spacing={4}>
          {/* Columna de la Imagen */}
          <Grid item xs={12} md={6}>
            <Box 
              component="img"
              sx={{
                width: '100%',
                maxHeight: 400,
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow: 2
              }}
              src={producto.images?.[0] || 'https://via.placeholder.com/400'}
              alt={producto.title}
            />
          </Grid>

          {/* Columna de la Información */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Box>
              {/* Etiqueta de la categoría */}
              <Chip 
                label={producto.category?.name || 'General'} 
                color="primary" 
                variant="outlined" 
                sx={{ mb: 2 }}
              />
              
              <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                {producto.title}
              </Typography>

              <Typography variant="h5" color="primary" fontWeight="bold" sx={{ my: 2 }}>
                ${producto.price}
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mt: 2, mb: 4 }}>
                {producto.description}
              </Typography>
            </Box>

            {/* Acción de compra */}
            <Button
              variant="contained"
              color="success"
              size="large"
              fullWidth
              startIcon={<AddShoppingCartIcon />}
              onClick={() => agregarProducto(producto)}
            >
              Añadir al Carrito
            </Button>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};