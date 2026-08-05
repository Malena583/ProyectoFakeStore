// src/pages/DetalleProducto.jsx
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Container, Grid, Box, Typography, Button, Card, CardMedia, Skeleton,
  Alert, Snackbar
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { CartContext } from '../contexts/CartContext';
import imagenDefault from '../assets/imagen-default.jfif';
import { limpiarTitulo } from '../utils/formatters';

export const DetalleProducto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarProducto } = useContext(CartContext);
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo encontrar el producto.');
        return res.json();
      })
      .then((data) => {
        const productoLimpio = {
          ...data,
          images: (data.images || []).map((imagen) => {
            if (
              !imagen ||
              imagen.includes('api.escuelajs.co') ||
              imagen.includes('placeimg.com') ||
              imagen.includes('placehold.co') ||
              imagen.includes('example.com')
            ) {
              return imagenDefault;
            }
            return imagen;
          })
        };
        setProducto(productoLimpio);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAgregar = () => {
    if (!producto) return;
    const res = agregarProducto(producto);
    if (!res.success) {
      setSnackbar({ open: true, message: res.message, severity: 'warning' });
      setTimeout(() => navigate('/registro'), 1500);
    } else {
      setSnackbar({ open: true, message: res.message, severity: 'success' });
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Skeleton variant="rectangular" height={350} sx={{ borderRadius: 2 }} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Skeleton variant="text" width="40%" height={24} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="80%" height={40} sx={{ mb: 2 }} />
            <Skeleton variant="text" width="30%" height={36} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" height={100} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" height={45} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (error || !producto) {
    return (
      <Container maxWidth="md" sx={{ mt: 5, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || 'El producto solicitado no existe.'}
        </Alert>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} component={Link} to="/productos">
          Volver al Catálogo
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      <Button variant="text" startIcon={<ArrowBackIcon />} component={Link} to="/productos" sx={{ mb: 3 }}>
        Volver a productos
      </Button>

      <Card sx={{ p: 3, boxShadow: 3 }}>
        <Grid container spacing={4} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <CardMedia
              component="img"
              sx={{ height: 280, width: '100%', objectFit: 'cover' }}
              src={producto.images?.[0] || imagenDefault}
              alt={limpiarTitulo(producto.title)}
              onError={(e) => {
                e.currentTarget.src = imagenDefault;
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="overline" color="text.secondary">
              Categoría: {producto.category?.name || 'General'}
            </Typography>
            <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
              {limpiarTitulo(producto.title)}
            </Typography>
            <Typography variant="h4" color="primary" fontWeight="bold" sx={{ my: 2 }}>
              ${producto.price.toFixed(2)}
            </Typography>
            <Typography variant="body1" color="text.secondary"
              sx={{ mb: 2 }}>
              {producto.description}
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartIcon />}
                fullWidth
                onClick={handleAgregar}
              >
                Agregar al Carrito
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};