// src/hooks/useProducts.js
import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';

/**
 * Custom Hook para gestionar la lógica de obtención de productos.
 * Retorna los datos, el estado de carga y si ocurrió algún error.
 */
export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        // Inicializamos el estado de carga antes de la petición
        setLoading(true);
        setError(null);
        
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        // Si la API falla, guardamos el mensaje de error
        setError(err.message || 'Ocurrió un error al cargar los productos');
      } finally {
        // Se ejecuta siempre, tanto si la promesa se cumple como si falla
        setLoading(false);
      }
    };

    getProducts();
  }, []); // Array vacío: se ejecuta solo al montar el componente

  return { products, loading, error };
};