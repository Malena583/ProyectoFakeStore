// src/hooks/useCategories.js
import { useState, useEffect } from 'react';
import { fetchCategories } from '../services/api';

// Detecta nombres "sucios" de datos de prueba (UUIDs, "Config-", "prueba", "_hash", etc.)
const esCategoriaValida = (nombre) => {
  if (!nombre) return false;
  const tieneUUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(nombre);
  const esPrueba = /prueba|config|updated/i.test(nombre);
  return !tieneUUID && !esPrueba;
};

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

        // Filtramos basura de prueba y quitamos duplicados por nombre
        const vistos = new Set();
        const categoriasLimpias = data.filter((cat) => {
          if (!esCategoriaValida(cat.name)) return false;
          if (vistos.has(cat.name)) return false;
          vistos.add(cat.name);
          return true;
        });

        setCategories(categoriasLimpias);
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