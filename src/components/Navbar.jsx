// src/components/Navbar.jsx
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Badge, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { UserContext } from '../contexts/UserContext';
import { CartContext } from '../contexts/CartContext';

export const Navbar = () => {
  const { usuario, logout } = useContext(UserContext);
  const { carrito } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculamos el total de productos físicos en el carrito (sumando sus cantidades)
  const cantidadItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  return (
    <AppBar position="sticky" color="primary">
      <Toolbar>
        {/* Logo / Nombre de la tienda */}
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          style={{ textDecoration: 'none', color: 'white', flexGrow: 1, fontWeight: 'bold' }}
        >
          Mi tienda online🛒
        </Typography>

        {/* Enlaces principales */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {/* AGREGAMOS EL BOTÓN DE INICIO AQUÍ */}
          <Button color="inherit" component={Link} to="/">Inicio</Button>
          
          <Button color="inherit" component={Link} to="/productos">Productos</Button>
          <Button color="inherit" component={Link} to="/contacto">Contacto</Button>

          {/* Botón del Carrito con Badge (contador) */}
          <Button color="inherit" component={Link} to="/carrito">
            <Badge badgeContent={cantidadItems} color="error">
              <ShoppingCartIcon />
            </Badge>
          </Button>

          {/* ÚNICA Sección Dinámica de Usuario */}
          {usuario ? (
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/perfil" 
                startIcon={<AccountCircleIcon />}
              >
                {usuario.nombre}
              </Button>
              <Button 
                color="secondary" 
                variant="contained" 
                size="small" 
                onClick={() => { logout(); navigate('/login'); }}
              >
                Salir
              </Button>
            </>
          ) : (
            // Si no hay usuario logueado, mostramos Ingresar y Registrate una sola vez
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button color="inherit" component={Link} to="/login">
                Ingresar
              </Button>
              <Button 
                color="secondary" 
                variant="contained" 
                size="small" 
                component={Link} 
                to="/registro"
              >
                Registrate
              </Button>
            </Box>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};    