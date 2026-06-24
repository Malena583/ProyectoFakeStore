// src/pages/Productos.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Container, Typography, Box, Grid, CircularProgress, Alert, 
  Card, CardContent, CardMedia, Button, TextField, MenuItem, Select, FormControl, InputLabel 
} from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';

export const Productos = () => {
  // Consumimos los dos hooks que creamos 
  const { products, loading: loadingProducts, error: errorProducts } = useProducts();
  const { categories, loading: loadingCategories, error: errorCategories } = useCategories();

  //  Estados locales para controlar los filtros de la interfaz
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');

  // Manejadores de eventos controlados
  const handleBusquedaChange = (e) => setBusqueda(e.target.value);
  const handleCategoriaChange = (e) => setCategoriaSeleccionada(e.target.value);

  // Lógica de Filtrado (Se ejecuta en cada renderizado basándose en los estados)
  const productosFiltrados = products.filter((producto) => {
    // Filtro por nombre (convertimos a minúsculas para que no importe si usa mayúsculas)
    const coincideNombre = producto.title.toLowerCase().includes(busqueda.toLowerCase());
    
    // Filtro por categoría (si es 'todas', pasa el filtro. Si no, comparamos IDs o nombres)
    const coincideCategoria = 
      categoriaSeleccionada === 'todas' || 
      producto.category?.id === Number(categoriaSeleccionada);

    return coincideNombre && coincideCategoria;
  });

  // Si cualquiera de las dos llamadas está cargando, mostramos el spinner
  const estaCargando = loadingProducts || loadingCategories;
  // Agrupamos errores si ocurren
  const errorGeneral = errorProducts || errorCategories;

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        Nuestro Catálogo de Productos
      </Typography>

      {/* --- SECCIÓN DE FILTROS --- */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        {/* Input Buscador */}
        <TextField
          label="Buscar producto por nombre..."
          variant="outlined"
          value={busqueda}
          onChange={handleBusquedaChange}
          sx={{ flexGrow: 1, minWidth: '250px' }}
        />

        {/* Selector de Categorías */}
        <FormControl sx={{ minWidth: '200px' }}>
          <InputLabel id="categoria-select-label">Categoría</InputLabel>
          <Select
            labelId="categoria-select-label"
            id="categoria-select"
            value={categoriaSeleccionada}
            label="Categoría"
            onChange={handleCategoriaChange}
          >
            <MenuItem value="todas">Todas las categorías</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* --- FEEDBACK VISUAL (Carga / Error) --- */}
      {estaCargando && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {errorGeneral && (
        <Alert severity="error" sx={{ my: 3 }}>
          {errorGeneral}
        </Alert>
      )}

      {/* --- RENDERIZADO DEL CATÁLOGO --- */}
      {!estaCargando && !errorGeneral && (
        <>
          {/* Si los filtros dejan la lista vacía */}
          {productosFiltrados.length === 0 ? (
            <Alert severity="info" sx={{ mt: 2 }}>
              No se encontraron productos que coincidan con los criterios de búsqueda.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {productosFiltrados.map((producto) => (
                <Grid item key={producto.id} xs={12} sm={6} md={4}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardMedia
                      component="img"
                      height="220"
                      image={producto.images?.[0] || 'https://via.placeholder.com/220'}
                      alt={producto.title}
                      onError={(e) => {
                        e.target.onerror = null; // Previene bucles infinitos si la de respaldo fallara
                        e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500'; // Imagen genérica de tecnología/e-commerce
                        }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      {/* Categoría en texto pequeño */}
                      <Typography variant="caption" color="text.secondary" block="true" sx={{ mb: 1, display: 'block' }}>
                        {producto.category?.name || 'General'}
                      </Typography>
                      
                      <Typography gutterBottom variant="h6" component="h2" noWrap title={producto.title}>
                        {producto.title}
                      </Typography>
                      
                      <Typography variant="body1" color="primary" fontWeight="bold" sx={{ mb: 2 }}>
                        ${producto.price}
                      </Typography>

                      <Button 
                        variant="contained" 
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
        </>
      )}
    </Container>
  );
};