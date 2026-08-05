// src/contexts/CartContext.jsx
import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Usuario activo (persistido)
  const [usuario, setUsuario] = useState(() => {
    const activo = localStorage.getItem('usuario_activo');
    return activo ? JSON.parse(activo) : null;
  });

  // Carrito persistido por usuario (clave distinta por email)
  const [carrito, setCarrito] = useState(() => {
    const activo = localStorage.getItem('usuario_activo');
    if (!activo) return [];
    const email = JSON.parse(activo).email;
    const guardado = localStorage.getItem(`carrito_${email}`);
    return guardado ? JSON.parse(guardado) : [];
  });

  // Guardar carrito en localStorage cada vez que cambia
  useEffect(() => {
    if (usuario) {
      localStorage.setItem(`carrito_${usuario.email}`, JSON.stringify(carrito));
    }
  }, [carrito, usuario]);

  // Registro de nuevo usuario
  const registrarUsuario = (nuevoUsuario) => {
    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];

    const existe = usuariosGuardados.some(
      (u) => u.email.toLowerCase() === nuevoUsuario.email.toLowerCase()
    );
    if (existe) {
      return { success: false, message: 'El correo electrónico ya se encuentra registrado.' };
    }

    const listaActualizada = [...usuariosGuardados, nuevoUsuario];
    localStorage.setItem('usuarios', JSON.stringify(listaActualizada));

    loginAuto(nuevoUsuario);
    return { success: true, message: `¡Bienvenido/a, ${nuevoUsuario.nombre}! Tu cuenta fue creada con éxito.` };
  };

  // Iniciar sesión
  const loginUsuario = (email, password) => {
    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioEncontrado = usuariosGuardados.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!usuarioEncontrado) {
      return { success: false, message: 'Correo o contraseña incorrectos.' };
    }

    loginAuto(usuarioEncontrado);
    return { success: true };
  };

  const loginAuto = (userObj) => {
    const usuarioSesion = { nombre: userObj.nombre, email: userObj.email };
    localStorage.setItem('usuario_activo', JSON.stringify(usuarioSesion));

    // Recuperamos el carrito guardado de ese usuario (si existía)
    const carritoGuardado = localStorage.getItem(`carrito_${usuarioSesion.email}`);
    setCarrito(carritoGuardado ? JSON.parse(carritoGuardado) : []);

    setUsuario(usuarioSesion);
  };

  // Cerrar sesión
  const logout = () => {
    localStorage.removeItem('usuario_activo');
    setUsuario(null);
    setCarrito([]);
  };

  // Carrito
  const agregarProducto = (producto) => {
    if (!usuario) {
      return { success: false, message: 'Debes iniciar sesión o registrarte para agregar productos.' };
    }
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    return { success: true, message: 'Producto agregado al carrito con éxito.' };
  };

  const cambiarCantidad = (id, cambio) => {
    setCarrito((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nueva = item.cantidad + cambio;
          return { ...item, cantidad: Math.max(1, nueva) };
        }
        return item;
      })
    );
  };

  const eliminarProducto = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => setCarrito([]);

  const total = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        usuario,
        carrito,
        registrarUsuario,
        loginUsuario,
        logout,
        agregarProducto,
        cambiarCantidad,
        eliminarProducto,
        vaciarCarrito,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  );
};