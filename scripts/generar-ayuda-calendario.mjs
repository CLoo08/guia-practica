// Genera public/imagenes/calendario/*.svg, las ilustraciones de cómo importar
// las fechas del planificador en Google Calendar. Son esquemas simplificados
// de la web de Google Calendar (sin logos ni datos), con un número que
// coincide con cada paso de la ayuda en PlanificadorPagina.astro.
//
// Si Google cambia los nombres de los menús, edítalos aquí y vuelve a correr:
//   node scripts/generar-ayuda-calendario.mjs

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ANCHO = 640;
const ALTO = 360;
const MORADO = '#7a1c79';
const TEXTO = '#2b1f2b';
const GRIS = '#6b5f6b';
const LINEA = '#e6dce6';
const SUAVE = '#f3eff3';
const FUENTE = 'system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif';

const salida = new URL('../public/imagenes/calendario/', import.meta.url);
mkdirSync(salida, { recursive: true });

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const texto = (x, y, t, { size = 13, color = TEXTO, peso = 400, ancla = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${peso}" fill="${color}" text-anchor="${ancla}">${escapar(t)}</text>`;

/** Número del paso en un círculo morado. */
const insignia = (x, y, n) =>
  `<circle cx="${x}" cy="${y}" r="13" fill="${MORADO}"/>${texto(x, y + 4.5, String(n), { size: 14, color: '#fff', peso: 700, ancla: 'middle' })}`;

/** Recuadro morado que resalta dónde hacer clic. */
const resaltar = (x, y, w, h, r = 10) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${MORADO}" stroke-width="3"/>`;

/** Ventana del navegador con calendar.google.com en la barra de dirección. */
const ventana = (contenido) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ANCHO} ${ALTO}" width="${ANCHO}" height="${ALTO}" font-family="${FUENTE}">
  <defs>
    <clipPath id="marco"><rect width="${ANCHO}" height="${ALTO}" rx="16"/></clipPath>
    <filter id="sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#3b0d3a" flood-opacity="0.18"/></filter>
  </defs>
  <g clip-path="url(#marco)">
    <rect width="${ANCHO}" height="${ALTO}" fill="#fff"/>
    <rect width="${ANCHO}" height="40" fill="${SUAVE}"/>
    <circle cx="20" cy="20" r="5" fill="#d9cfd9"/><circle cx="36" cy="20" r="5" fill="#d9cfd9"/><circle cx="52" cy="20" r="5" fill="#d9cfd9"/>
    <rect x="80" y="10" width="300" height="20" rx="10" fill="#fff"/>
    ${texto(94, 24.5, 'calendar.google.com', { size: 12, color: GRIS })}
    ${contenido}
  </g>
  <rect x="0.75" y="0.75" width="${ANCHO - 1.5}" height="${ALTO - 1.5}" rx="16" fill="none" stroke="${LINEA}" stroke-width="1.5"/>
</svg>
`;

/** Cuadrícula tenue de un calendario semanal, de fondo. */
function cuadricula(x, y, w, h) {
  const columnas = 7;
  const filas = 5;
  let lineas = '';
  for (let i = 0; i <= columnas; i++) {
    const cx = x + (w / columnas) * i;
    lineas += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + h}" stroke="${LINEA}"/>`;
  }
  for (let j = 0; j <= filas; j++) {
    const cy = y + (h / filas) * j;
    lineas += `<line x1="${x}" y1="${cy}" x2="${x + w}" y2="${cy}" stroke="${LINEA}"/>`;
  }
  return lineas;
}

/** Barra superior de la aplicación (sin logo). */
const cabecera = `
  <line x1="0" y1="96" x2="${ANCHO}" y2="96" stroke="${LINEA}"/>
  <path d="M22 60h18M22 68h18M22 76h18" stroke="${GRIS}" stroke-width="2.2" stroke-linecap="round"/>
  <rect x="60" y="59" width="96" height="18" rx="5" fill="#ece6ec"/>
  <rect x="172" y="55" width="56" height="26" rx="13" fill="#fff" stroke="#d9cfd9"/>
  ${texto(200, 72.5, 'Hoy', { size: 12, ancla: 'middle' })}
  <circle cx="470" cy="68" r="8" fill="none" stroke="${GRIS}" stroke-width="2"/><path d="M476 74l6 6" stroke="${GRIS}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="512" cy="68" r="10" fill="none" stroke="${GRIS}" stroke-width="2"/>${texto(512, 72.5, '?', { size: 13, color: GRIS, peso: 700, ancla: 'middle' })}`;

/** Engranaje sencillo: un aro con dientes (trazo discontinuo) y un centro. */
const engranaje = (x, y, color) =>
  `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${color}" stroke-width="5" stroke-dasharray="3.2 2.45"/><circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="${color}" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="2.4" fill="${color}"/>`;

/** Barra lateral de la configuración, con un elemento seleccionado. */
function lateralConfiguracion(seleccionado, { tenue = false } = {}) {
  const elementos = [
    ['General', true],
    ['Idioma y región'],
    ['Zona horaria'],
    ['Notificaciones'],
    ['Añadir calendario', true],
    ['Importar y exportar', true],
    ['Configuración de mis calendarios', true],
  ];
  let y = 132;
  return elementos
    .map(([nombre, principal]) => {
      const actual = nombre === seleccionado;
      const fila = `${actual ? `<rect x="10" y="${y - 19}" width="220" height="28" rx="14" fill="#f6f0f6"/>` : ''}${texto(principal ? 24 : 40, y, nombre, {
        size: 13,
        color: actual ? MORADO : tenue ? '#a99ea9' : principal ? TEXTO : GRIS,
        peso: actual || principal ? 600 : 400,
      })}`;
      y += 30;
      return fila;
    })
    .join('');
}

const cabeceraConfiguracion = `
  <line x1="0" y1="96" x2="${ANCHO}" y2="96" stroke="${LINEA}"/>
  <path d="M30 68h-12M24 62l-6 6l6 6" fill="none" stroke="${GRIS}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  ${texto(48, 75, 'Configuración', { size: 20 })}
  <line x1="240" y1="96" x2="240" y2="${ALTO}" stroke="${LINEA}"/>`;

/** Líneas de texto tenues para el contenido de fondo. */
const lineasTenues = (x, y, anchos) =>
  anchos.map((w, i) => `<rect x="${x}" y="${y + i * 26}" width="${w}" height="10" rx="5" fill="#efe9ef"/>`).join('');

const imagenes = {
  // Paso 2: engranaje › Configuración.
  'paso-2-configuracion.svg': ventana(`
    ${cabecera}
    ${cuadricula(24, 116, 384, 220)}
    ${engranaje(556, 68, MORADO)}
    <circle cx="556" cy="68" r="20" fill="none" stroke="${MORADO}" stroke-width="3"/>
    ${insignia(590, 48, 2)}
    <g filter="url(#sombra)"><rect x="428" y="104" width="190" height="160" rx="12" fill="#fff"/></g>
    <rect x="436" y="112" width="174" height="34" rx="8" fill="#f6f0f6"/>
    ${resaltar(436, 112, 174, 34, 8)}
    ${texto(452, 134, 'Configuración', { size: 14, color: MORADO, peso: 700 })}
    ${texto(452, 176, 'Papelera', { size: 14, color: GRIS })}
    ${texto(452, 210, 'Densidad y color', { size: 14, color: GRIS })}
    ${texto(452, 244, 'Imprimir', { size: 14, color: GRIS })}`),

  // Paso 3: Importar y exportar, en el menú de la izquierda.
  'paso-3-importar-exportar.svg': ventana(`
    ${cabeceraConfiguracion}
    ${lateralConfiguracion('Importar y exportar')}
    ${resaltar(10, 263, 220, 28, 14)}
    ${insignia(222, 250, 3)}
    ${lineasTenues(272, 124, [220, 300, 260, 180, 290, 240, 200])}`),

  // Pasos 4 y 5: elegir el archivo y el calendario, e Importar.
  'paso-4-5-importar.svg': ventana(`
    ${cabeceraConfiguracion}
    ${lateralConfiguracion('Importar y exportar', { tenue: true })}
    ${texto(270, 132, 'Importar', { size: 20 })}
    <rect x="270" y="148" width="320" height="58" rx="10" fill="#faf7fa" stroke="#d9cfd9" stroke-dasharray="5 4"/>
    <path d="M296 186v-16M289 176l7-7l7 7M287 190h18" fill="none" stroke="${GRIS}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${texto(318, 172, 'Seleccionar archivo de tu ordenador', { size: 13, color: GRIS })}
    ${texto(318, 192, 'practica-profesional.ics', { size: 14, peso: 700 })}
    ${resaltar(270, 148, 320, 58)}
    ${texto(270, 236, 'Añadir al calendario', { size: 12, color: GRIS })}
    <rect x="270" y="244" width="320" height="38" rx="8" fill="#fff" stroke="#d9cfd9"/>
    <rect x="284" y="257" width="12" height="12" rx="3" fill="${MORADO}"/>
    ${texto(306, 268, 'Práctica profesional', { size: 14 })}
    <path d="M566 259l6 6l6-6" fill="none" stroke="${GRIS}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${resaltar(270, 244, 320, 38, 8)}
    ${insignia(604, 214, 4)}
    <rect x="270" y="302" width="104" height="36" rx="18" fill="${MORADO}"/>
    ${texto(322, 325, 'Importar', { size: 14, color: '#fff', peso: 700, ancla: 'middle' })}
    ${insignia(392, 320, 5)}`),

  // Consejo: Otros calendarios › + › Crear calendario.
  'crear-calendario.svg': ventana(`
    ${cabecera}
    <line x1="240" y1="96" x2="240" y2="${ALTO}" stroke="${LINEA}"/>
    ${cuadricula(256, 116, 364, 220)}
    <rect x="18" y="110" width="96" height="36" rx="12" fill="#fff" stroke="#d9cfd9"/>
    <path d="M36 128h12M42 122v12" stroke="${GRIS}" stroke-width="2.2" stroke-linecap="round"/>
    ${texto(58, 133, 'Crear', { size: 13 })}
    ${texto(24, 178, 'Mis calendarios', { size: 13, peso: 600 })}
    <rect x="26" y="190" width="12" height="12" rx="3" fill="#2563a8"/>${texto(48, 200, 'Personal', { size: 13, color: GRIS })}
    <rect x="26" y="214" width="12" height="12" rx="3" fill="#0f8a7e"/>${texto(48, 224, 'Tareas', { size: 13, color: GRIS })}
    ${texto(24, 266, 'Otros calendarios', { size: 13, peso: 600 })}
    <path d="M196 262h12M202 256v12" stroke="${MORADO}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="202" cy="262" r="15" fill="none" stroke="${MORADO}" stroke-width="3"/>
    <g filter="url(#sombra)"><rect x="226" y="248" width="230" height="104" rx="12" fill="#fff"/></g>
    ${texto(244, 274, 'Suscribirse a calendario', { size: 13, color: GRIS })}
    <rect x="234" y="284" width="214" height="32" rx="8" fill="#f6f0f6"/>
    ${resaltar(234, 284, 214, 32, 8)}
    ${texto(244, 305, 'Crear calendario', { size: 14, color: MORADO, peso: 700 })}
    ${texto(244, 338, 'Explorar calendarios de interés', { size: 13, color: GRIS })}`),
};

for (const [nombre, svg] of Object.entries(imagenes)) {
  writeFileSync(fileURLToPath(new URL(nombre, salida)), svg);
  console.log(`✓ imagenes/calendario/${nombre}`);
}
