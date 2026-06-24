// src/pages/Login.jsx
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box, Alert, Card, CardContent } from '@mui/material';
import { UserContext } from '../contexts/UserContext';

export const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const [credenciales, setCredenciales] = useState({ email: '', password: '' });
  const [errorForm, setErrorForm] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredenciales((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorForm('');
    if (!credenciales.email.includes('@')) {
      setErrorForm('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    if (credenciales.password.length < 6) {
      setErrorForm('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const resultado = login(credenciales.email, credenciales.password);
    if (resultado.success) {
      navigate('/');
    } else {
      setErrorForm(resultado.message);
    }
  };

  return (
    <Container maxWidth="xs">
      {/* Añadimos una Card para que resalte */}
      <Card sx={{ mt: 8, bgcolor: '#aaacfa', boxShadow: 4, borderRadius: 3 }}>
        <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* El texto del título ahora se asegura de ser oscuro */}
          <Typography component="h1" variant="h5" fontWeight="bold" color="text.primary">
            Iniciar Sesión
          </Typography>

          {errorForm && (
            <Alert severity="error" sx={{ width: '100%', mt: 2 }}>
              {errorForm}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Correo Electrónico"
              name="email"
              autoComplete="email"
              autoFocus
              value={credenciales.email}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Contraseña"
              name="password"
              type="password"
              autoComplete="current-password"
              value={credenciales.password}
              onChange={handleChange}
            />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
              Ingresar
            </Button>
            
            <Typography variant="body2" color="text.secondary" align="center">
              ¿No tienes cuenta? <Link to="/registro" style={{ color: '#f5f5f5', fontWeight: 'bold' }}>Regístrate aquí</Link>
            </Typography>
          </Box>
          
        </CardContent>
      </Card>
    </Container>
  );
};