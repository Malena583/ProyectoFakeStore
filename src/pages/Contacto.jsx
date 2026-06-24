// src/pages/Contacto.jsx
import { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Alert, Card, CardContent } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export const Contacto = () => {
  // Un único estado objeto para controlar todo el formulario de consulta
  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  });

  const [errorForm, setErrorForm] = useState('');
  const [exitoMsg, setExitoMsg] = useState('');

  // Manejador de cambios dinámico usando la propiedad [name] de los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue por completo
    setErrorForm('');
    setExitoMsg('');

    // Validación: Campos vacíos
    if (!formulario.nombre.trim() || !formulario.email.trim() || !formulario.asunto.trim() || !formulario.mensaje.trim()) {
      setErrorForm('Todos los campos son obligatorios para enviar tu consulta.');
      return;
    }

    //  Validación: Formato de Correo Electrónico
    if (!formulario.email.includes('@')) {
      setErrorForm('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    // Si pasa las validaciones, simulamos el envío exitoso de la consulta
    setExitoMsg(`¡Gracias ${formulario.nombre}! Tu mensaje sobre "${formulario.asunto}" fue enviado con éxito. Nos contactaremos pronto.`);
    
    // Limpiamos los campos del formulario restableciendo el estado original
    setFormulario({
      nombre: '',
      email: '',
      asunto: '',
      mensaje: ''
    });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom sx={{ mb: 2, textAlign: 'center' }}>
        Contacto ✉️
      </Typography>
      <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
        ¿Tienes alguna duda o inconveniente con tu pedido? Déjanos un mensaje.
      </Typography>

      {/* Mensajes de feedback condicionales */}
      {errorForm && (
        <Alert severity="error" sx={{ width: '100%', mb: 3 }}>
          {errorForm}
        </Alert>
      )}

      {exitoMsg && (
        <Alert severity="success" sx={{ width: '100%', mb: 3 }}>
          {exitoMsg}
        </Alert>
      )}

      <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: 4 }}>
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Nombre Completo"
              name="nombre"
              value={formulario.nombre}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Correo Electrónico"
              name="email"
              autoComplete="email"
              value={formulario.email}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Asunto"
              name="asunto"
              value={formulario.asunto}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Mensaje / Consulta"
              name="mensaje"
              multiline
              rows={4}
              value={formulario.mensaje}
              onChange={handleChange}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              endIcon={<SendIcon />}
              sx={{ mt: 3 }}
            >
              Enviar Mensaje
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};