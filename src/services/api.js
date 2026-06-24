// src/services/api.js

// URL base de la API de Platzi Fake Store
const BASE_URL = 'https://api.escuelajs.co/api/v1';

/**
 * Obtiene la lista completa de productos.
 * Utiliza async/await y maneja errores de respuesta HTTP de forma básica.
 */
export const fetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) {
      throw new Error('Error al obtener los productos');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error en fetchProducts:", error);
    throw error;
  }
};

/**
 * Obtiene un único producto buscando por su ID.
 * @param {string|number} id - ID del producto
 */
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener el producto con ID ${id}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error en fetchProductById (${id}):`, error);
    throw error;
  }
};

/**
 * Obtiene todas las categorías disponibles en la tienda.
 */
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/categories`);
    if (!response.ok) {
      throw new Error('Error al obtener las categorías');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error en fetchCategories:", error);
    throw error;
  }
};