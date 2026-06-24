// src/contexts/CartContext.jsx
import { createContext, useState } from 'react';

//  Inicializamos el contexto del carrito
export const CartContext = createContext();

//  Creamos el componente Proveedor
export const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  /**
   * Agrega un producto al carrito o incrementa su cantidad si ya existe.
   * @param {Object} producto - Objeto del producto de la API
   */
  const agregarProducto = (producto) => {
    setCarrito((prevCarrito) => {
      // Verificamos si el producto ya está en el carrito
      const existe = prevCarrito.find((item) => item.id === producto.id);

      if (existe) {
        // Si existe, mapeamos el carrito incrementando la cantidad del item correspondiente
        return prevCarrito.map((item) =>
          item.id === producto.id 
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item
        );
      }

      // Si es nuevo, lo agregamos al array con cantidad: 1 usando el spread operator
      return [...prevCarrito, { ...producto, cantidad: 1 }];
    });
  };

  /**
   * Elimina un producto por completo del carrito buscando por su ID.
   * @param {number|string} id - ID del producto a remover
   */
  const eliminarProducto = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  /**
   * Remueve todos los elementos del carrito restableciendo el estado.
   */
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  /**
   * Calcula el costo total de todos los productos multiplicando precio por cantidad.
   * Se calcula en cada renderizado basándose en el estado actual del carrito.
   */
  const total = carrito.reduce(
    (acumulador, item) => acumulador + item.price * item.cantidad, 
    0
  );

  // Pasamos el estado del carrito y sus funciones controladoras al Value
  return (
    <CartContext.Provider 
      value={{ 
        carrito, 
        agregarProducto, 
        eliminarProducto, 
        vaciarCarrito, 
        total 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};