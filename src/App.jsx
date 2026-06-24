// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';

// Importamos componentes de interfaz
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Importamos páginas
import { Home } from './pages/Home';
import { Productos } from './pages/Productos';
import { DetalleProducto } from './pages/DetalleProducto';
import { Login } from './pages/Login';
import { Registro } from './pages/Registro';
import { Carrito } from './pages/Carrito';
import { Perfil } from './pages/Perfil';
import { Contacto } from './pages/Contacto';
import { NotFound } from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      {/* Contenedor Flexbox para estirar el sitio y empujar el footer hacia abajo */}
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        {/* Barra de navegación superior con Material UI */}
        <Navbar />

        {/* Contenido principal dinámico según la ruta */}
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/producto/:id" element={<DetalleProducto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Box>

        {/* Footer estructurado */}
        <Footer />

      </Box>
    </BrowserRouter>
  );
}

export default App;
