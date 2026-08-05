// src/pages/Registro.jsx
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Card, Typography, Button, Box, TextField, Alert } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { CartContext } from '../contexts/CartContext';

export const Registro = () => {
  const { registrarUsuario } = useContext(CartContext);
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre.trim() || !email.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    } 

    setError('');
    const resultado = registrarUsuario({ nombre, email, password });
    if (!resultado.success) {
      setError(resultado.message);
      return;
    }
    setExito(resultado.message);
    setTimeout(() => navigate('/productos'), 1500);
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 4 }}>
      <Card sx={{ p: 4, boxShadow: 3 }}>
        <Typography variant="h5" component="h1" fontWeight="bold"
          sx={{ textAlign: 'center' }} gutterBottom>
          Crear Cuenta
        </Typography>
        <Typography variant="body2" color="text.secondary"
          sx={{ textAlign: 'center', mb: 3 }}>
          Regístrate para poder agregar productos a tu carrito.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {exito && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {exito}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="nombre"
            label="Nombre Completo"
            name="nombre"
            autoFocus
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Correo Electrónico"
            name="email"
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

          <TextField
            margin="normal"
            required
            fullWidth
            name="confirmPassword"
            label="Confirmar Contraseña"
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" fullWidth size="large" startIcon={<PersonAddIcon />} sx={{ mt: 3, mb: 2 }}>
            Registrarme
          </Button>
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            ¿Ya tienes una cuenta?{' '}
            <Button component={Link} to="/login" variant="text" size="small">
              Inicia sesión aquí
            </Button>
          </Typography>
        </Box>
      </Card>
    </Container>
  );
};