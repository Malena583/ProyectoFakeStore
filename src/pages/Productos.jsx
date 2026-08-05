// src/pages/Productos.jsx
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Container, Typography, Box, Skeleton, Alert,
  Card, CardContent, CardMedia, Button, TextField, MenuItem, Select,
  FormControl, InputLabel, Snackbar, Pagination
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { CartContext } from '../contexts/CartContext';
import imagenDefault from '../assets/imagen-default.jfif';
import { limpiarTitulo } from '../utils/formatters';
const PRODUCTOS_POR_PAGINA = 9;

export const Productos = () => {
  const { products, loading: loadingProducts, error: errorProducts, refetch } = useProducts();
  const { categories, loading: loadingCategories, error: errorCategories } = useCategories();
  const { agregarProducto } = useContext(CartContext);
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');
  const [pagina, setPagina] = useState(1);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value);
    setPagina(1); // volvemos a la página 1 al buscar
  };

  const handleCategoriaChange = (e) => {
    setCategoriaSeleccionada(e.target.value);
    setPagina(1); // volvemos a la página 1 al cambiar categoría
  };

  const handleLimpiarFiltros = () => {
    setBusqueda('');
    setCategoriaSeleccionada('todas');
    setPagina(1);
  };

  const handleAgregarAlCarrito = (producto) => {
    const respuesta = agregarProducto(producto);
    if (!respuesta.success) {
      setSnackbar({ open: true, message: respuesta.message, severity: 'warning' });
      setTimeout(() => { navigate('/registro'); }, 1500);
    } else {
      setSnackbar({ open: true, message: respuesta.message, severity: 'success' });
    }
  };

  const productosFiltrados = products.filter((producto) => {
    const coincideNombre = producto.title.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoriaSeleccionada === 'todas' || producto.category?.id === Number(categoriaSeleccionada);
    return coincideNombre && coincideCategoria;
  });

  // Paginación
  const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA);
  const inicio = (pagina - 1) * PRODUCTOS_POR_PAGINA;
  const productosPagina = productosFiltrados.slice(inicio, inicio + PRODUCTOS_POR_PAGINA);

  const estaCargando = loadingProducts || loadingCategories;
  const errorGeneral = errorProducts || errorCategories;

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        Nuestro Catálogo de Productos
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <TextField
          label="Buscar producto por nombre..."
          variant="outlined"
          value={busqueda}
          onChange={handleBusquedaChange}
          sx={{ flexGrow: 1, minWidth: '250px' }}
        />
        <FormControl sx={{ minWidth: '200px' }}>
          <InputLabel id="categoria-select-label">Categoría</InputLabel>
          <Select
            labelId="categoria-select-label"
            id="categoria-select"
            value={categoriaSeleccionada}
            label="Categoría"
            onChange={handleCategoriaChange}
            MenuProps={{
              slotProps: {
                style: {
                  maxHeight: 280,
                  width: 260
                }
              }
            }}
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

      {estaCargando && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((skeleId) => (
            <Card key={skeleId} sx={{ width: '100%', height: 430, display: 'flex', flexDirection: 'column' }}>
              <Skeleton variant="rectangular" height={180} />
              <CardContent sx={{ flexGrow: 1, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box>
                  <Skeleton variant="text" width="30%" height={20} sx={{ mb: 1 }} />
                  <Skeleton variant="text" width="90%" height={28} sx={{ mb: 1 }} />
                  <Skeleton variant="text" width="25%" height={24} />
                </Box>
                <Skeleton variant="rectangular" height={80} sx={{ borderRadius: 1 }} />
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {errorGeneral && !estaCargando && (
        <Alert
          severity="error"
          sx={{ my: 3 }}
          action={
            <Button color="inherit" size="small" onClick={refetch}>
              Reintentar
            </Button>
          }
        >
          {errorGeneral}
        </Alert>
      )}

      {!estaCargando && !errorGeneral && (
        <>
          {productosFiltrados.length === 0 ? (
            <Alert
              severity="info"
              sx={{ mt: 2 }}
              action={
                <Button color="inherit" size="small" onClick={handleLimpiarFiltros}>
                  Limpiar filtros
                </Button>
              }
            >
              No se encontraron productos que coincidan con la búsqueda "{busqueda}".
            </Alert>
          ) : (
            <>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                  gap: 3
                }}
              >
                {productosPagina.map((producto) => (
                  <Card
                    key={producto.id}
                    sx={{
                      width: '100%',
                      height: 430,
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
                          component="h2"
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

                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                        <Button
                          variant="contained"
                          color="primary"
                          startIcon={<ShoppingCartIcon />}
                          fullWidth
                          size="small"
                          onClick={() => handleAgregarAlCarrito(producto)}
                        >
                          Agregar al carrito
                        </Button>
                        <Button
                          variant="outlined"
                          color="inherit"
                          startIcon={<VisibilityIcon />}
                          fullWidth
                          component={Link}
                          to={`/producto/${producto.id}`}
                          size="small"
                        >
                          Ver Detalle
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>

              {totalPaginas > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination
                    count={totalPaginas}
                    page={pagina}
                    onChange={(e, value) => setPagina(value)}
                    color="primary"
                  />
                </Box>
              )}
            </>
          )}
        </>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};