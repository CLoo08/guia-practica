// Genera public/imagenes/og/<slug>.png, la imagen que se muestra al compartir
// un enlace de cada facultad en redes sociales y mensajería (1200×630).
//
// Si cambia el nombre o el logo de una facultad, vuelve a correr:
//   node scripts/generar-og.mjs

import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { facultades } from '../src/data/facultades.js';

const ANCHO = 1200;
const ALTO = 630;
const LOGO = 168;
const salida = new URL('../public/imagenes/og/', import.meta.url);
mkdirSync(salida, { recursive: true });

const escapar = (texto) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Parte el nombre en líneas de hasta `max` caracteres sin cortar palabras.
function lineas(texto, max) {
  const resultado = [];
  let actual = '';
  for (const palabra of texto.split(' ')) {
    if (actual && (actual + ' ' + palabra).length > max) {
      resultado.push(actual);
      actual = palabra;
    } else {
      actual = actual ? `${actual} ${palabra}` : palabra;
    }
  }
  if (actual) resultado.push(actual);
  return resultado;
}

for (const facultad of facultades) {
  const nombre = lineas(facultad.nombre, 30)
    .map((linea, i) => `<tspan x="80" dy="${i === 0 ? 0 : 64}">${escapar(linea)}</tspan>`)
    .join('');

  const fondo = `
<svg xmlns="http://www.w3.org/2000/svg" width="${ANCHO}" height="${ALTO}">
  <defs>
    <radialGradient id="brillo" cx="85%" cy="15%" r="70%">
      <stop offset="0" stop-color="#9b3a99"/>
      <stop offset="1" stop-color="#5c135b"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#brillo)"/>
  <rect x="${ANCHO - 80 - LOGO - 24}" y="68" width="${LOGO + 48}" height="${LOGO + 48}" rx="40" fill="#ffffff"/>
  <g font-family="Segoe UI, Helvetica, Arial, sans-serif" fill="#ffffff">
    <text x="80" y="128" font-size="44" font-weight="700" letter-spacing="-0.5">GuíaPráctica</text>
    <text x="80" y="330" font-size="54" font-weight="700">${nombre}</text>
    <text x="80" y="${ALTO - 70}" font-size="30" fill-opacity="0.85">La práctica profesional como trabajo de graduación · UTP</text>
  </g>
</svg>`;

  const logo = await sharp(fileURLToPath(new URL(`../public${facultad.logo}`, import.meta.url)))
    .resize(LOGO, LOGO, { fit: 'contain', background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .png()
    .toBuffer();

  const archivo = new URL(`${facultad.slug}.png`, salida);
  await sharp(Buffer.from(fondo))
    .composite([{ input: logo, left: ANCHO - 80 - LOGO, top: 92 }])
    .png({ compressionLevel: 9 })
    .toFile(fileURLToPath(archivo));
  console.log(`✓ imagenes/og/${facultad.slug}.png`);
}
