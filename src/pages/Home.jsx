// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Typography, Button, Box, Grid, CircularProgress, Alert, Card, CardContent, CardMedia } from '@mui/material';
import { useProducts } from '../hooks/useProducts';

export const Home = () => {
  const { products, loading, error } = useProducts();
  const [productosDestacados, setProductosDestacados] = useState([]);

  // Efecto para seleccionar 8 productos aleatorios una vez que la lista se cargue
  useEffect(() => {
    if (products.length > 0) {
      // Copiamos el array con spread operator para no mutar el estado original
      const productosMezclados = [...products].sort(() => 0.5 - Math.random());
      // Cortamos los primeros 8 elementos
      setProductosDestacados(productosMezclados.slice(0, 8));
    }
  }, [products]); // Se ejecuta cuando 'products' cambia de vacío a lleno

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Sección Destacada / Banner de Bienvenida */}
      <Box 
        sx={{ 
          bgcolor: 'action.selected', 
          p: 5, 
          borderRadius: 2, 
          textAlign: 'center', 
          mb: 5 
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          ¡Bienvenido a Mi tienda online!
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Descubre los mejores productos que puedas encontrar.
        </Typography>
        <Button variant="contained" color="primary" size="large" component={Link} to="/productos">
          Ver Catálogo Completo
        </Button>
      </Box>

      {/* Título de la Sección de Productos */}
      <Typography variant="h4" component="h2" gutterBottom fontWeight="medium" sx={{ mb: 3 }}>
        Productos Destacados
      </Typography>

      {/* Manejo de Estados de la API (Carga, Error, Éxito) */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ my: 3 }}>
          {error}
        </Alert>
      )}

      {/* Renderizado de la lista de productos aleatorios */}
      {!loading && !error && (
        <Grid container spacing={3}>
          {productosDestacados.map((producto) => (
            <Grid item key={producto.id} xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={producto.images?.[0] || 'https://via.placeholder.com/200'}
                  alt={producto.title}
                  onError={(e) => {
                    e.target.onerror = null; // Previene bucles infinitos si la de respaldo fallara
                    e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500'; // Imagen genérica de tecnología/e-commerce
                    }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="h3" noWrap>
                    {producto.title}
                  </Typography>
                  <Typography variant="body1" color="primary" fontWeight="bold" sx={{ mb: 2 }}>
                    ${producto.price}
                  </Typography>
                  <Button 
                    variant="outlined" 
                    fullWidth 
                    component={Link} 
                    to={`/producto/${producto.id}`}
                  >
                    Ver Detalle
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};