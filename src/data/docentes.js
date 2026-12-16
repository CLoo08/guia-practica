// Docentes de cada facultad. Los JSON los actualiza cada semana
// scripts/actualizar-docentes.mjs con los datos de docentes.utp.ac.pa.
const archivos = import.meta.glob('./data-*.json', { eager: true, import: 'default' });

/**
 * @param {import('./facultades.js').Facultad} facultad
 * @returns {any[]}
 */
export function docentesDe(facultad) {
  const docentes = archivos[`./${facultad.archivoDocentes}`];
  if (!docentes) throw new Error(`No existe src/data/${facultad.archivoDocentes}`);
  return docentes;
}
