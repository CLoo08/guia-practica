// Actualiza src/data/data-*.json con los docentes publicados en
// https://docentes.utp.ac.pa/ (no tiene API: se lee el HTML público).
//
// Uso: node scripts/actualizar-docentes.mjs
//
// - "activo" es tu selección de quién se muestra en la página: se conserva.
//   Los docentes nuevos entran con "activo": true y aparecen en el resumen
//   del PR para que decidas. Los que ya no están en el sitio pasan a false.
// - El correo se conserva del JSON actual: el sitio lo oculta a propósito y
//   este script no lo extrae. Los docentes nuevos quedan con "correo": null.
// - Si el sitio devuelve muchos menos docentes de lo esperado (por ejemplo,
//   porque cambió su HTML), no se escribe nada y el script termina con error.

import { readFile, writeFile } from 'node:fs/promises';

const SITIO = 'https://docentes.utp.ac.pa';
const AGENTE = 'Mozilla/5.0 (compatible; actualizador-docentes)';
const SIMULTANEAS = 3; // consultas a la vez, para no cargar el sitio
const PAUSA_MS = 300; // entre consultas de un mismo hilo
const MINIMO_RELATIVO = 0.6; // si llegan menos del 60 % de los docentes del JSON, se aborta
const FOTO_POR_DEFECTO = '../../imagenes/default_portrait.webp';
const SIN_DEPARTAMENTO = 'Sin departamento';

const FACULTADES = [
  { archivo: 'data-sistemas.json', unidad: 'FACULTAD DE ING. DE SISTEMAS COMPUTACIONALES' },
  { archivo: 'data-cienciasytecnologia.json', unidad: 'FACULTAD DE CIENCIAS Y TECNOLOGIA' },
  { archivo: 'data-civil.json', unidad: 'FACULTAD DE INGENIERIA CIVIL' },
  { archivo: 'data-electrica.json', unidad: 'FACULTAD DE INGENIERIA ELECTRICA' },
  { archivo: 'data-industrial.json', unidad: 'FACULTAD DE INGENIERIA INDUSTRIAL' },
  { archivo: 'data-mecanica.json', unidad: 'FACULTAD DE INGENIERIA MECANICA' },
];

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function obtener(url, intentos = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': AGENTE } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (error) {
      if (i >= intentos) throw new Error(`No se pudo leer ${url}: ${error.message}`);
      await esperar(1000 * i);
    }
  }
}

const entidades = { amp: '&', quot: '"', '#39': "'", lt: '<', gt: '>', nbsp: ' ', '#160': ' ' };
const limpiar = (html = '') =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#?\w+);/g, (m, e) => entidades[e] ?? m)
    .replace(/\s+/g, ' ')
    .trim();

// «Ácido Ñandú» -> «ACIDO NANDU», para comparar nombres sin importar tildes ni espacios.
const clave = (nombre) =>
  nombre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s*,\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();

// Ids de los perfiles de una facultad, recorriendo todas las páginas de la búsqueda.
async function idsDeFacultad(unidad) {
  const url = (pagina) =>
    `${SITIO}/search?${new URLSearchParams({ nombre: '', unidad, page: String(pagina) })}`;
  const primera = await obtener(url(1));
  const paginas = Math.max(1, ...[...primera.matchAll(/[?&;]page=(\d+)/g)].map((m) => Number(m[1])));
  const ids = new Set();
  for (let p = 1; p <= paginas; p++) {
    const html = p === 1 ? primera : await obtener(url(p));
    for (const m of html.matchAll(/perfil\/view\?id=(\d+)/g)) ids.add(m[1]);
    if (p > 1) await esperar(PAUSA_MS);
  }
  return [...ids];
}

// Lee un campo del perfil: <strong>Etiqueta:</strong> valor </p>
const campo = (html, etiqueta) =>
  limpiar(html.match(new RegExp(`<strong>${etiqueta}:</strong>([\\s\\S]*?)</p>`, 'i'))?.[1]);

async function perfil(id) {
  const html = await obtener(`${SITIO}/docentes/perfil/view?id=${id}`);
  const nombre = limpiar(html.match(/<h5 class="card-title">([\s\S]*?)<\/h5>/)?.[1]);
  if (!nombre) throw new Error(`El perfil ${id} no tiene nombre: ¿cambió el HTML del sitio?`);
  const foto = html.match(/<img src="([^"]+)"[^>]*docentes-images/)?.[1] ?? '';
  return {
    nombre,
    foto: foto.includes('/docentes_images/') ? foto.split('/docentes_images/')[1] : FOTO_POR_DEFECTO,
    unidad: campo(html, 'Unidad'),
    departamento: campo(html, 'Departamento') || SIN_DEPARTAMENTO,
    cargo: campo(html, 'Cargo'),
    edificio: campo(html, 'Ubicación'),
  };
}

// Ejecuta tareas con un límite de consultas simultáneas.
async function enParalelo(items, tarea) {
  const resultados = new Array(items.length);
  let siguiente = 0;
  const hilo = async () => {
    while (siguiente < items.length) {
      const i = siguiente++;
      resultados[i] = await tarea(items[i]);
      await esperar(PAUSA_MS);
    }
  };
  await Promise.all(Array.from({ length: SIMULTANEAS }, hilo));
  return resultados;
}

async function actualizar({ archivo, unidad }) {
  const ruta = new URL(`../src/data/${archivo}`, import.meta.url);
  const anteriores = JSON.parse(await readFile(ruta, 'utf8'));
  const porNombre = new Map(anteriores.map((d) => [clave(d.name), d]));

  const ids = await idsDeFacultad(unidad);
  const perfiles = await enParalelo(ids, perfil);

  const enSitioAntes = anteriores.length;
  if (perfiles.length < enSitioAntes * MINIMO_RELATIVO) {
    throw new Error(
      `${archivo}: el sitio devolvió ${perfiles.length} docentes y el JSON tenía ${enSitioAntes}. ` +
        'No se escribe nada; revisa si cambió el sitio.',
    );
  }

  const vistos = new Set();
  const nuevos = [];
  const docentes = perfiles.map((p) => {
    const k = clave(p.nombre);
    vistos.add(k);
    const previo = porNombre.get(k);
    if (!previo) nuevos.push(p.nombre);
    return {
      name: p.nombre,
      image: p.foto,
      facultad: p.unidad,
      edificio: p.edificio,
      posicion: p.cargo,
      correo: previo?.correo?.trim() || null,
      activo: previo ? previo.activo === true : true,
      departamento: p.departamento,
    };
  });

  // Los que ya no aparecen se conservan inactivos, con sus datos anteriores.
  const retirados = anteriores
    .filter((d) => !vistos.has(clave(d.name)))
    .map((d) => ({ ...d, activo: false }));
  const salieron = retirados.filter((d) => porNombre.get(clave(d.name))?.activo).map((d) => d.name);

  const todos = [...docentes, ...retirados].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  await writeFile(ruta, JSON.stringify(todos, null, 2) + '\n');

  const mostrados = docentes.filter((d) => d.activo);
  return { archivo, activos: mostrados.length, nuevos, salieron, sinCorreo: mostrados.filter((d) => !d.correo).length };
}

const resumen = [];
let fallos = 0;
for (const facultad of FACULTADES) {
  try {
    const r = await actualizar(facultad);
    resumen.push(r);
    console.log(
      `${r.archivo}: ${r.activos} activos, ${r.nuevos.length} nuevos, ${r.salieron.length} ya no aparecen, ${r.sinCorreo} sin correo`,
    );
  } catch (error) {
    fallos++;
    console.error(`ERROR ${error.message}`);
  }
}

// Resumen en Markdown para el pull request que abre la GitHub Action.
const lineas = ['| Facultad | Mostrados en la página | Nuevos | Ya no aparecen | Mostrados sin correo |', '|---|---|---|---|---|'];
for (const r of resumen) {
  lineas.push(`| ${r.archivo} | ${r.activos} | ${r.nuevos.length} | ${r.salieron.length} | ${r.sinCorreo} |`);
}
for (const r of resumen) {
  if (r.nuevos.length) lineas.push('', `**Nuevos en ${r.archivo}** (entran con "activo": true y sin correo; cámbialos a mano si hace falta):`, ...r.nuevos.map((n) => `- ${n}`));
  if (r.salieron.length) lineas.push('', `**Ya no aparecen en ${r.archivo}** (quedan con "activo": false):`, ...r.salieron.map((n) => `- ${n}`));
}
if (process.env.RESUMEN) await writeFile(process.env.RESUMEN, lineas.join('\n') + '\n');

if (fallos) process.exit(1);
