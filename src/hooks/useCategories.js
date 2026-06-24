// src/hooks/useCategories.js
import { useState, useEffect } from 'react';
import { fetchCategories } from '../services/api';

/**
 * Custom Hook para gestionar la obtención de categorías de la tienda.
 */
export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        setError(err.message || 'Error al cargar las categorías');
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);

  return { categories, loading, error };
};