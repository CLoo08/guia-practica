// Genera public/imagenes/cronograma-practica.svg, el ejemplo de cronograma
// (diagrama de Gantt) que se muestra en la página del anteproyecto.
//
// Para cambiar actividades o semanas, edita «sprints» y vuelve a correr:
//   node scripts/generar-cronograma.mjs
//
// Las semanas se cuentan desde 0: el mes M, semana S es (M * 4) + (S - 1).

import { writeFileSync } from 'node:fs';

const MESES = 7; // Mes 0 a Mes 6
const SEMANAS = MESES * 4;

// [desde, hasta] en semanas, ambas incluidas.
const sprints = [
  {
    nombre: 'Sprint 0: Capacitación', semanas: [0, 3], color: '#7a1c79',
    actividades: [
      ['Metodología de la empresa', [0, 0]],
      ['Organización del equipo', [0, 0]],
      ['Elección de herramientas y frameworks', [0, 1]],
      ['Familiarización y lectura de la documentación', [1, 3]],
    ],
  },
  {
    nombre: 'Sprint 1: Análisis de los requerimientos', semanas: [3, 6], color: '#2563a8',
    actividades: [
      ['Reunión con los stakeholders para identificar las necesidades y objetivos del sistema', [3, 4]],
      ['Refinamiento de los requerimientos del sistema', [5, 6]],
    ],
  },
  {
    nombre: 'Sprint 2: Diseño', semanas: [7, 10], color: '#0f8a7e',
    actividades: [
      ['Análisis del diseño de interfaces actual', [7, 8]],
      ['Diseño responsive', [8, 9]],
      ['Apoyo en el diseño de la base de datos', [9, 10]],
    ],
  },
  { nombre: 'Sprint 3: Funcionalidad X', semanas: [11, 13], color: '#4b8a2e', actividades: [['Descripción de la funcionalidad', [11, 13]]] },
  { nombre: 'Sprint 4: Funcionalidad X', semanas: [14, 16], color: '#c2790f', actividades: [['Descripción de la funcionalidad', [14, 16]]] },
  { nombre: 'Sprint 5: Funcionalidad X', semanas: [16, 18], color: '#c4462d', actividades: [['Descripción de la funcionalidad', [16, 18]]] },
  { nombre: 'Sprint 6: Funcionalidad X', semanas: [19, 21], color: '#b0306a', actividades: [['Descripción de la funcionalidad', [19, 21]]] },
  { nombre: 'Sprint 7: Pruebas', semanas: [22, 25], color: '#5b4bb5', actividades: [['Nombre de la prueba', [22, 25]]] },
  { nombre: 'Sprint 8: Documentación', semanas: [26, 27], color: '#3d6b8c', actividades: [['Descripción del mantenimiento', [26, 27]]] },
];
const continua = { nombre: 'Redacción de informes', semanas: [0, SEMANAS - 1], color: '#6b5f6b' };

// Medidas
const ANCHO_ETIQUETA = 380;
const ANCHO_SEMANA = 34;
const ALTO_CABECERA = 64;
const ALTO_LINEA = 18;
const MARGEN = 24;
const FUENTE = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MAX_CARACTERES = 46;

const ancho = MARGEN * 2 + ANCHO_ETIQUETA + SEMANAS * ANCHO_SEMANA;
const x0 = MARGEN + ANCHO_ETIQUETA;
const xSemana = (s) => x0 + s * ANCHO_SEMANA;

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function partirTexto(texto, max) {
  const lineas = [];
  let actual = '';
  for (const palabra of texto.split(' ')) {
    if (actual && (actual + ' ' + palabra).length > max) {
      lineas.push(actual);
      actual = palabra;
    } else {
      actual = actual ? `${actual} ${palabra}` : palabra;
    }
  }
  if (actual) lineas.push(actual);
  return lineas;
}

// Filas en orden
const filas = [];
for (const sp of sprints) {
  filas.push({ tipo: 'sprint', texto: sp.nombre, semanas: sp.semanas, color: sp.color });
  for (const [texto, semanas] of sp.actividades) filas.push({ tipo: 'actividad', texto, semanas, color: sp.color });
}
filas.push({ tipo: 'continua', texto: continua.nombre, semanas: continua.semanas, color: continua.color });

let y = MARGEN + ALTO_CABECERA;
for (const f of filas) {
  f.lineas = partirTexto(f.texto, MAX_CARACTERES);
  f.y = y;
  f.alto = Math.max(f.tipo === 'actividad' ? 34 : 40, 16 + f.lineas.length * ALTO_LINEA);
  y += f.alto;
}
const altoTabla = y;
const alto = altoTabla + MARGEN;

const partes = [];
const add = (s) => partes.push(s);

add(`<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}" font-family="${FUENTE}" role="img">`);
add(`<title>Ejemplo de cronograma de actividades de la práctica profesional</title>`);
add(`<rect width="${ancho}" height="${alto}" fill="#ffffff"/>`);

// Fondo de meses alternos
for (let m = 0; m < MESES; m++) {
  if (m % 2 === 1) add(`<rect x="${xSemana(m * 4)}" y="${MARGEN}" width="${4 * ANCHO_SEMANA}" height="${altoTabla - MARGEN}" fill="#faf6fa"/>`);
}

// Fondo de las filas de sprint
for (const f of filas) {
  if (f.tipo !== 'actividad') add(`<rect x="${MARGEN}" y="${f.y}" width="${ancho - MARGEN * 2}" height="${f.alto}" fill="#f3ecf3" fill-opacity="0.75"/>`);
}

// Cabecera
add(`<rect x="${MARGEN}" y="${MARGEN}" width="${ancho - MARGEN * 2}" height="${ALTO_CABECERA}" rx="10" fill="#7a1c79"/>`);
add(`<rect x="${MARGEN}" y="${MARGEN + ALTO_CABECERA - 10}" width="${ancho - MARGEN * 2}" height="10" fill="#7a1c79"/>`);
add(`<text x="${MARGEN + 16}" y="${MARGEN + ALTO_CABECERA / 2 + 6}" font-size="17" font-weight="700" fill="#ffffff">Actividades</text>`);
for (let m = 0; m < MESES; m++) {
  const cx = xSemana(m * 4) + 2 * ANCHO_SEMANA;
  add(`<text x="${cx}" y="${MARGEN + 26}" font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle">Mes ${m}</text>`);
  for (let s = 0; s < 4; s++) {
    add(`<text x="${xSemana(m * 4 + s) + ANCHO_SEMANA / 2}" y="${MARGEN + 51}" font-size="12" font-weight="600" fill="#ffffff" fill-opacity="0.8" text-anchor="middle">S${s + 1}</text>`);
  }
}

// Cuadrícula
const yTop = MARGEN + ALTO_CABECERA;
for (let s = 0; s <= SEMANAS; s++) {
  const inicioMes = s % 4 === 0;
  add(`<line x1="${xSemana(s)}" y1="${inicioMes ? MARGEN + 34 : yTop}" x2="${xSemana(s)}" y2="${altoTabla}" stroke="${inicioMes ? '#d9c8d9' : '#eee6ee'}" stroke-width="1"/>`);
}
for (const f of filas) {
  add(`<line x1="${MARGEN}" y1="${f.y + f.alto}" x2="${ancho - MARGEN}" y2="${f.y + f.alto}" stroke="${f.tipo === 'actividad' ? '#eee6ee' : '#e0d2e0'}" stroke-width="1"/>`);
}
add(`<rect x="${MARGEN}" y="${MARGEN}" width="${ancho - MARGEN * 2}" height="${altoTabla - MARGEN}" rx="10" fill="none" stroke="#d9c8d9" stroke-width="1.5"/>`);

// Etiquetas y barras
for (const f of filas) {
  const esActividad = f.tipo === 'actividad';
  const xTexto = MARGEN + (esActividad ? 36 : 16);
  const yPrimera = f.y + f.alto / 2 - ((f.lineas.length - 1) * ALTO_LINEA) / 2 + 5;
  if (f.tipo === 'sprint') add(`<rect x="${MARGEN + 14}" y="${f.y + f.alto / 2 - 7}" width="4" height="14" rx="2" fill="${f.color}"/>`);
  f.lineas.forEach((linea, i) => {
    add(`<text x="${f.tipo === 'sprint' ? xTexto + 12 : xTexto}" y="${yPrimera + i * ALTO_LINEA}" font-size="${esActividad ? 14 : 15}" font-weight="${esActividad ? 400 : 700}" fill="${esActividad ? '#4a3f4a' : '#2b1f2b'}">${esc(linea)}</text>`);
  });

  const [desde, hasta] = f.semanas;
  const alturaBarra = esActividad ? 16 : 22;
  const x = xSemana(desde) + 3;
  const w = (hasta - desde + 1) * ANCHO_SEMANA - 6;
  add(`<rect x="${x}" y="${f.y + (f.alto - alturaBarra) / 2}" width="${w}" height="${alturaBarra}" rx="${alturaBarra / 2}" fill="${f.color}" fill-opacity="${esActividad ? 0.35 : 1}"/>`);
}

add('</svg>');
writeFileSync(new URL('../public/imagenes/cronograma-practica.svg', import.meta.url), partes.join('\n') + '\n');
console.log(`cronograma-practica.svg: ${ancho} × ${alto}`);
