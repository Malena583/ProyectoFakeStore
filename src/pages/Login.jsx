// src/pages/Login.jsx
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Card, Typography, Button, Box, TextField, Alert } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import { CartContext } from '../contexts/CartContext';

export const Login = () => {
  const { loginUsuario } = useContext(CartContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }

    setError('');
    const resultado = loginUsuario(email, password);

    if (!resultado.success) {
      setError(resultado.message);
      return;
    }

    navigate('/productos');
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 4 }}>
      <Card sx={{ p: 4, boxShadow: 3 }}>
        <Typography variant="h5" component="h1" fontWeight="bold"
          sx={{ textAlign: 'center' }} gutterBottom>
          Iniciar Sesión
        </Typography>
        <Typography variant="body2" color="text.secondary"
          sx={{ textAlign: 'center', mb: 3 }}>
          Ingresa tus credenciales para acceder a tu cuenta.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Correo Electrónico"
            name="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Contraseña"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" fullWidth size="large" startIcon={<LoginIcon />} sx={{ mt: 3, mb: 2 }}>
            Ingresar
          </Button>
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            ¿No tienes cuenta?{' '}
            <Button component={Link} to="/registro" variant="text" size="small">
              Regístrate aquí
            </Button>
          </Typography>
        </Box>
      </Card>
    </Container>
  );
};