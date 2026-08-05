// src/utils/formatters.js

/**
 * Limpia títulos de productos de prueba que vienen con UUIDs
 * (ej: "Electronics from Config-60fa43b6-bb19-4dc4-b2e4-addb298b4e7a")
 * dejando solo la parte legible.
 */
export const limpiarTitulo = (titulo) => {
  if (!titulo) return 'Producto sin nombre';

  const limpio = titulo
    // elimina UUIDs completos (formato 8-4-4-4-12)
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '')
    // elimina palabras de relleno que suelen acompañar al UUID
    .replace(/\b(Config|updatedName)\b-?/gi, '')
    // limpia guiones y espacios sobrantes que quedan al borrar lo anterior
    .replace(/[-\s]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return limpio || 'Producto sin nombre';
};