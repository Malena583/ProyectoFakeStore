// src/components/Navbar.jsx
import { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Badge, Box,
  IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, Divider
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { CartContext } from '../contexts/CartContext';

const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', to: '/productos' },
  { label: 'Contacto', to: '/contacto' },
];

export const Navbar = () => {
  const { usuario, logout, carrito } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cantidadItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  const cerrarMenu = () => setMenuAbierto(false);

  const contenidoDrawer = (
    <Box sx={{ width: 260 }} role="presentation">
      <Typography variant="h6" fontWeight="bold" sx={{ p: 2 }}>
        Mi tienda online 🛒
      </Typography>
      <Divider />
      <List>
        {navLinks.map((link) => (
          <ListItem key={link.to} disablePadding>
            <ListItemButton
              component={Link}
              to={link.to}
              onClick={cerrarMenu}
              selected={location.pathname === link.to}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/carrito" onClick={cerrarMenu}>
            <ListItemText primary={`Carrito (${cantidadItems})`} />
          </ListItemButton>
        </ListItem>
      </List>
      <Divider />
      <List>
        {usuario ? (
          <>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/perfil" onClick={cerrarMenu}>
                <ListItemText primary={usuario.nombre} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => { logout(); cerrarMenu(); navigate('/login'); }}>
                <ListItemText primary="Salir" />
              </ListItemButton>
            </ListItem>
          </>
        ) : (
          <>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/login" onClick={cerrarMenu}>
                <ListItemText primary="Ingresar" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/registro" onClick={cerrarMenu}>
                <ListItemText primary="Registrate" />
              </ListItemButton>
            </ListItem>
          </>
        )}
      </List>
    </Box>
  );

  return (
    <AppBar position="sticky" color="primary" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <Toolbar>
        {/* Botón hamburguesa: solo visible en mobile */}
        <IconButton
          color="inherit"
          edge="start"
          aria-label="abrir menú"
          onClick={(e) => { e.currentTarget.blur(); setMenuAbierto(true); }}
          sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: 'none',
            color: 'white',
            flexGrow: 1,
            fontWeight: 800,
            fontSize: { xs: '1rem', sm: '1.25rem' },
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          Mi tienda online🛒
        </Typography>

        {/* Menú horizontal: solo visible en desktop */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
          {navLinks.map((link) => {
            const activo = location.pathname === link.to;
            return (
              <Button
                key={link.to}
                color="inherit"
                component={Link}
                to={link.to}
                sx={{
                  position: 'relative',
                  opacity: activo ? 1 : 0.75,
                  fontWeight: activo ? 700 : 500,
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 2,
                    left: '20%',
                    width: activo ? '60%' : '0%',
                    height: '2px',
                    bgcolor: 'secondary.main',
                    transition: 'width 0.2s ease'
                  },
                  '&:hover::after': { width: '60%' }
                }}
              >
                {link.label}
              </Button>
            );
          })}

          {usuario ? (
            <>
              <Button color="inherit" component={Link} to="/perfil" startIcon={<AccountCircleIcon />}>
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
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button color="inherit" component={Link} to="/login">Ingresar</Button>
              <Button color="secondary" variant="contained" size="small" component={Link} to="/registro">
                Registrate
              </Button>
            </Box>
          )}
        </Box>

        {/* Carrito: siempre visible */}
        <Button color="inherit" component={Link} to="/carrito" sx={{ ml: 1 }}>
          <Badge badgeContent={cantidadItems} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </Button>
      </Toolbar>

      <Drawer anchor="left" open={menuAbierto} onClose={cerrarMenu}>
        {contenidoDrawer}
      </Drawer>
    </AppBar>
  );
};