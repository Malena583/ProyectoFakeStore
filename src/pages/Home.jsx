// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Typography, Button, Box, CircularProgress, Alert, Card, CardContent, CardMedia } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import imagenDefault from '../assets/imagen-default.jfif';
import { limpiarTitulo } from '../utils/formatters';

export const Home = () => {
  const { products, loading, error, refetch } = useProducts();
  const [productosDestacados, setProductosDestacados] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const productosMezclados = [...products].sort(() => 0.5 - Math.random());
      setProductosDestacados(productosMezclados.slice(0, 8));
    }
  }, [products]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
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

      <Typography variant="h4" component="h2" gutterBottom fontWeight="medium" sx={{ mb: 3 }}>
        Productos Destacados
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert
          severity="error"
          sx={{ my: 3 }}
          action={
            <Button color="inherit" size="small" onClick={refetch}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3
          }}
        >
          {productosDestacados.map((producto) => (
            <Card
              key={producto.id}
              sx={{
                width: '100%',
                height: 380,
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                }
              }}
            >
              <CardMedia
                component="img"
                sx={{ height: 180, width: '100%', objectFit: 'cover' }}
                src={producto.images?.[0] || imagenDefault}
                alt={producto.title}
                onError={(e) => {
                  e.currentTarget.src = imagenDefault;
                }}
              />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', p: 2 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                    {producto.category?.name || 'General'}
                  </Typography>
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="h3"
                    title={limpiarTitulo(producto.title)}
                    sx={{
                      fontSize: '0.95rem',
                      fontWeight: 'bold',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      height: '2.8em',
                      mb: 1
                    }}
                  >
                    {limpiarTitulo(producto.title)}
                  </Typography>
                  <Typography variant="body1" color="primary" fontWeight="bold">
                    ${producto.price.toFixed(2)}
                  </Typography>
                </Box>
                <Button variant="outlined" fullWidth component={Link} to={`/producto/${producto.id}`} size="medium">
                  Ver Detalle
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
};