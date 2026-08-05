// src/theme.js
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1a1a2e',      // grafito oscuro
      light: '#2d2d4a',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#d86aff',      // rojo para contraste (CTAs, badges, indicador activo)
      dark: '#ab3ed8',
      contrastText: '#ffffff'
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff'
    },
    text: {
      primary: '#1a1a2e',
      secondary: '#6b6b80'
    }
  },
  typography: {
    fontFamily: '"Segoe UI", Roboto, system-ui, sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 600, textTransform: 'none' }
  },
  shape: {
    borderRadius: 10
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
        containedSecondary: {
          boxShadow: 'none',
          '&:hover': { boxShadow: '0px 4px 12px rgba(230, 57, 70, 0.35)' }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        }
      }
    }
  }
});