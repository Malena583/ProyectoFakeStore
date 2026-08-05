// src/hooks/useProducts.js
import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from '../services/api';

const IMAGEN_DEFAULT = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();

      const productosLimpios = data.map((producto) => ({
        ...producto,
        images: (producto.images || []).map((imagen) => {
          if (
            !imagen ||
            imagen.includes('api.escuelajs.co') ||
            imagen.includes('placeimg.com') ||
            imagen.includes('placehold.co') ||   // 👈 agregado
            imagen.includes('example.com')
          ) {
            return IMAGEN_DEFAULT;
          }
          return imagen;
        })
      }));

      setProducts(productosLimpios);
    } catch (err) {
      if (err.message === 'Failed to fetch' || !navigator.onLine) {
        setError('No se pudieron cargar los productos. Por favor, comprueba tu conexión a internet.');
      } else {
        setError(err.message || 'Ocurrió un error al cargar los productos. Intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return { products, loading, error, refetch: getProducts };
};