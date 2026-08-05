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
        bgcolor: 'primary.main',
        color: 'white',
        pt: 6,
        pb: 3,
        mt: 'auto',
        borderTop: '3px solid',
        borderColor: 'secondary.main'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Mi tienda online 🛒
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.6 }}>
              Tu tienda online de confianza. Bueno, bonito y barato
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Enlaces Rápidos
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { label: 'Inicio', to: '/' },
                { label: 'Catálogo de Productos', to: '/productos' },
                { label: 'Contacto', to: '/contacto' }
              ].map((link) => (
                <Typography
                  key={link.to}
                  component={Link}
                  to={link.to}
                  variant="body2"
                  sx={{
                    color: 'white',
                    textDecoration: 'none',
                    opacity: 0.8,
                    transition: 'color 0.2s, opacity 0.2s',
                    '&:hover': { color: 'secondary.main', opacity: 1 }
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Síguenos
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <IconButton
                aria-label="Facebook"
                component="a"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                aria-label="Instagram"
                component="a"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                aria-label="Twitter"
                component="a"
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}
              >
                <TwitterIcon />
              </IconButton>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Soporte: info@malenaber.com
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, bgcolor: 'rgba(255, 255, 255, 0.15)' }} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};