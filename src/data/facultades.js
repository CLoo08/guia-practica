// Registro único de las facultades. Las rutas, la barra de navegación, las
// páginas de cada facultad y scripts/actualizar-docentes.mjs salen de aquí:
// para añadir una facultad basta con agregarla a esta lista (y crear su
// pasos.astro, que es el único contenido propio de cada una).
//
// Este archivo lo importa también un script de Node, así que no debe usar
// alias de Vite ni importar JSON.

/**
 * @typedef {object} Facultad
 * @property {string} slug Identificador en la URL (/facultad/<slug>).
 * @property {string} basePath Prefijo de sus rutas ('' para Sistemas, que vive en la raíz).
 * @property {string} nombre Nombre completo.
 * @property {string} corto Nombre corto para la barra de navegación.
 * @property {string} logo Logo de la facultad.
 * @property {string} archivoDocentes JSON en src/data con sus docentes.
 * @property {string} unidad Nombre de la unidad en docentes.utp.ac.pa.
 */

/** @type {Facultad[]} */
export const facultades = [
  {
    slug: 'sistemas',
    basePath: '',
    nombre: 'Facultad de Ingeniería de Sistemas Computacionales',
    corto: 'Sistemas',
    logo: '/imagenes/logos_facultades/logo_fisc.webp',
    archivoDocentes: 'data-sistemas.json',
    unidad: 'FACULTAD DE ING. DE SISTEMAS COMPUTACIONALES',
  },
  {
    slug: 'cienciasytecnologia',
    basePath: '/facultad/cienciasytecnologia',
    nombre: 'Facultad de Ciencias y Tecnología',
    corto: 'Ciencias y Tecnología',
    logo: '/imagenes/logos_facultades/logo_fcyt.webp',
    archivoDocentes: 'data-cienciasytecnologia.json',
    unidad: 'FACULTAD DE CIENCIAS Y TECNOLOGIA',
  },
  {
    slug: 'civil',
    basePath: '/facultad/civil',
    nombre: 'Facultad de Ingeniería Civil',
    corto: 'Civil',
    logo: '/imagenes/logos_facultades/logo_fic.webp',
    archivoDocentes: 'data-civil.json',
    unidad: 'FACULTAD DE INGENIERIA CIVIL',
  },
  {
    slug: 'electrica',
    basePath: '/facultad/electrica',
    nombre: 'Facultad de Ingeniería Eléctrica',
    corto: 'Eléctrica',
    logo: '/imagenes/logos_facultades/logo_fie.webp',
    archivoDocentes: 'data-electrica.json',
    unidad: 'FACULTAD DE INGENIERIA ELECTRICA',
  },
  {
    slug: 'industrial',
    basePath: '/facultad/industrial',
    nombre: 'Facultad de Ingeniería Industrial',
    corto: 'Industrial',
    logo: '/imagenes/logos_facultades/logo_fii.webp',
    archivoDocentes: 'data-industrial.json',
    unidad: 'FACULTAD DE INGENIERIA INDUSTRIAL',
  },
  {
    slug: 'mecanica',
    basePath: '/facultad/mecanica',
    nombre: 'Facultad de Ingeniería Mecánica',
    corto: 'Mecánica',
    logo: '/imagenes/logos_facultades/logo_fim.webp',
    archivoDocentes: 'data-mecanica.json',
    unidad: 'FACULTAD DE INGENIERIA MECANICA',
  },
];

/**
 * Prefijo de la facultad a la que pertenece una ruta: '/facultad/civil' para
 * '/facultad/civil/pasos', y '' para las rutas de Sistemas (la raíz).
 * @param {string} ruta
 */
export const basePathDe = (ruta) =>
  ruta.startsWith('/facultad/') ? ruta.split('/').slice(0, 3).join('/') : '';

/**
 * Facultad a la que pertenece una ruta (Sistemas si no coincide ninguna).
 * @param {string} ruta
 * @returns {Facultad}
 */
export const facultadDeRuta = (ruta) => {
  const basePath = basePathDe(ruta);
  return facultades.find((f) => f.basePath === basePath) ?? facultades[0];
};

/**
 * Rutas estáticas para las páginas que comparten todas las facultades
 * (src/pages/[...base]/*.astro): 'base' es el prefijo sin la barra inicial,
 * y undefined para Sistemas, que vive en la raíz.
 */
export const rutasDeFacultades = () =>
  facultades.map((facultad) => ({
    params: { base: facultad.basePath.slice(1) || undefined },
    props: { facultad },
  }));
