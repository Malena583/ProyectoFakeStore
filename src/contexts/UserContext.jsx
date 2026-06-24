// src/contexts/UserContext.jsx
import { createContext, useState } from 'react';

// Inicializamos el contexto
export const UserContext = createContext();

// Creamos el componente Proveedor (Provider)
export const UserProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  
  // Guardamos temporalmente el usuario registrado en memoria para simular el backend
  const [usuarioRegistrado, setUsuarioRegistrado] = useState(null);

  /**
   * Registra un nuevo usuario guardándolo en el estado temporal.
   * @param {Object} datosUsuario - Contiene { nombre, email, password }
   */
  const registro = (datosUsuario) => {
    setUsuarioRegistrado(datosUsuario);
    return { success: true, message: 'Usuario registrado con éxito.' };
  };

  /**
   * Simula el inicio de sesión validando contra el usuario registrado temporalmente.
   * @param {string} email 
   * @param {string} password 
   */
  const login = (email, password) => {
    // Validación de ejemplo: si no hay usuario registrado, permitimos ingresar con cualquier clave
    // Si hay uno registrado, exigimos que coincidan los datos
    if (usuarioRegistrado) {
      if (usuarioRegistrado.email === email && usuarioRegistrado.password === password) {
        setUsuario({
          nombre: usuarioRegistrado.nombre,
          email: usuarioRegistrado.email
        });
        return { success: true };
      } else {
        return { success: false, message: 'Credenciales incorrectas.' };
      }
    } else {
      // Login de cortesía por si prueban directo sin registrarse antes
      setUsuario({ nombre: 'Usuario Invitado', email: email });
      return { success: true };
    }
  };

  /**
   * Cierra la sesión del usuario limpiando el estado.
   */
  const logout = () => {
    setUsuario(null);
  };

  // Pasamos el estado y las funciones necesarias dentro del objeto value
  return (
    <UserContext.Provider value={{ usuario, login, logout, registro }}>
      {children}
    </UserContext.Provider>
  );
};