// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import { Box, Container, Grid, Typography, IconButton, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.main', // Hereda el color azul principal del tema
        color: 'white',
        pt: 6,
        pb: 3,
        mt: 'auto', // Empuja el footer al fondo si hay poco contenido en la página
        boxShadow: '0px -4px 10px rgb(246, 239, 239)'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Columna 1: Sobre la Empresa */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Mi tienda online 🛒
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.6 }}>
              Tu tienda online de confianza. Bueno, bonito y barato
            </Typography>
          </Grid>

          {/* Columna 2: Enlaces Rápidos */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Enlaces Rápidos
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>
                Inicio
              </Link>
              <Link to="/productos" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>
                Catálogo de Productos
              </Link>
              <Link to="/contacto" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>
                Contacto
              </Link>
            </Box>
          </Grid>

          {/* Columna 3: Redes Sociales y Soporte */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Síguenos
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <IconButton color="inherit" aria-label="Facebook">
                <FacebookIcon />
              </IconButton>
              <IconButton color="inherit" aria-label="Instagram">
                <InstagramIcon />
              </IconButton>
              <IconButton color="inherit" aria-label="Twitter">
                <TwitterIcon />
              </IconButton>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Soporte: info@malenaber.com
            </Typography>
          </Grid>
        </Grid>

        {/* Separador Horizontal */}
        <Divider sx={{ my: 3, bgcolor: 'rgba(255, 255, 255, 0.2)' }} />

        {/* Derechos de autor / Copyright */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};