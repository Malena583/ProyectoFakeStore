// src/pages/Registro.jsx
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box, Alert, Card, CardContent } from '@mui/material';
import { UserContext } from '../contexts/UserContext';

export const Registro = () => {
  const { registro } = useContext(UserContext);
  const navigate = useNavigate();

  const [datos, setDatos] = useState({ nombre: '', email: '', password: '', confirmarPassword: '' });
  const [errorForm, setErrorForm] = useState('');
  const [exitoMsg, setExitoMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorForm('');
    setExitoMsg('');

    if (!datos.nombre.trim() || !datos.email || !datos.password || !datos.confirmarPassword) {
      setErrorForm('Todos los campos son obligatorios.');
      return;
    }
    if (!datos.email.includes('@')) {
      setErrorForm('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    if (datos.password.length < 6) {
      setErrorForm('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (datos.password !== datos.confirmarPassword) {
      setErrorForm('Las contraseñas no coinciden.');
      return;
    }

    const resultado = registro({ nombre: datos.nombre, email: datos.email, password: datos.password });
    if (resultado.success) {
      setExitoMsg(resultado.message + ' Redirigiendo al login...');
      setTimeout(() => navigate('/login'), 2000);
    }
  };

  return (
    <Container maxWidth="xs">
      {/* Añadimos la Card  para el Registro */}
      <Card sx={{ mt: 4, mb: 4, bgcolor: '#aaacfa', boxShadow: 4, borderRadius: 3 }}>
        <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <Typography component="h1" variant="h5" fontWeight="bold" color="text.primary">
            Crear Cuenta
          </Typography>

          {errorForm && <Alert severity="error" sx={{ width: '100%', mt: 2 }}>{errorForm}</Alert>}
          {exitoMsg && <Alert severity="success" sx={{ width: '100%', mt: 2 }}>{exitoMsg}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Nombre Completo"
              name="nombre"
              value={datos.nombre}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Correo Electrónico"
              name="email"
              autoComplete="email"
              value={datos.email}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Contraseña"
              name="password"
              type="password"
              value={datos.password}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Confirmar Contraseña"
              name="confirmarPassword"
              type="password"
              value={datos.confirmarPassword}
              onChange={handleChange}
            />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
              Registrarse
            </Button>

            <Typography variant="body2" color="text.secondary" align="center">
              ¿Ya tienes una cuenta? <Link to="/login" style={{ color: '#f5f5f5', fontWeight: 'bold' }}>Inicia sesión aquí</Link>
            </Typography>
          </Box>
          
        </CardContent>
      </Card>
    </Container>
  );
};