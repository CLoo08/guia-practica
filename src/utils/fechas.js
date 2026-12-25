// Cálculo de fechas del planificador. Trabaja con fechas sin hora en UTC para
// que la zona horaria del navegador no corra un día los resultados.

/** 'AAAA-MM-DD' → Date a medianoche UTC (o null si no es válida). */
export function leerFecha(texto) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto ?? '');
  if (!m) return null;
  const fecha = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  // Rechaza días que no existen (p. ej. 30 de febrero), que Date pasaría al mes siguiente.
  return fecha.getUTCDate() === +m[3] && fecha.getUTCMonth() === +m[2] - 1 ? fecha : null;
}

/** Date → 'AAAAMMDD' (formato de iCalendar). */
export const fechaIcs = (fecha) => fecha.toISOString().slice(0, 10).replace(/-/g, '');

/** Suma meses; si el día no existe en el mes de llegada, usa el último. */
export function sumarMeses(fecha, meses) {
  const anio = fecha.getUTCFullYear();
  const mes = fecha.getUTCMonth() + meses;
  const ultimoDia = new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();
  return new Date(Date.UTC(anio, mes, Math.min(fecha.getUTCDate(), ultimoDia)));
}

export function sumarDias(fecha, dias) {
  return new Date(fecha.getTime() + dias * 86_400_000);
}

// Fiestas y duelos nacionales con fecha fija (mes, día), según el Código de Trabajo.
const FERIADOS_FIJOS = [
  [1, 1], [1, 9], [5, 1], [11, 3], [11, 5], [11, 10], [11, 28], [12, 8], [12, 20], [12, 25],
];

/** Domingo de Pascua de un año (algoritmo gregoriano anónimo). */
function pascua(anio) {
  const a = anio % 19;
  const b = Math.floor(anio / 100);
  const c = anio % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(Date.UTC(anio, Math.floor(n / 31) - 1, (n % 31) + 1));
}

/**
 * Feriado nacional de Panamá. Si cae domingo, el descanso pasa al lunes. No
 * incluye los días libres que se decretan cada año ni los recesos de la UTP.
 * @param {Date} fecha
 */
export function esFeriado(fecha) {
  const esFijo = (f) => FERIADOS_FIJOS.some(([mes, dia]) => f.getUTCMonth() + 1 === mes && f.getUTCDate() === dia);
  if (esFijo(fecha)) return true;
  if (fecha.getUTCDay() === 1 && esFijo(sumarDias(fecha, -1))) return true;
  const diasDesdePascua = Math.round((fecha.getTime() - pascua(fecha.getUTCFullYear()).getTime()) / 86_400_000);
  return diasDesdePascua === -47 || diasDesdePascua === -2; // martes de Carnaval y Viernes Santo
}

/** Suma (o resta, si es negativo) días hábiles: de lunes a viernes, sin feriados. */
export function sumarDiasHabiles(fecha, dias) {
  let resultado = fecha;
  const paso = Math.sign(dias);
  for (let restantes = Math.abs(dias); restantes > 0; ) {
    resultado = sumarDias(resultado, paso);
    const dia = resultado.getUTCDay();
    if (dia !== 0 && dia !== 6 && !esFeriado(resultado)) restantes--;
  }
  return resultado;
}

/**
 * Aplica un desplazamiento del planificador: meses, luego días calendario,
 * luego días hábiles.
 * @param {Date} fecha
 * @param {{ meses?: number, diasCalendario?: number, diasHabiles?: number }} d
 */
export function desplazar(fecha, d) {
  let resultado = fecha;
  if (d.meses) resultado = sumarMeses(resultado, d.meses);
  if (d.diasCalendario) resultado = sumarDias(resultado, d.diasCalendario);
  if (d.diasHabiles) resultado = sumarDiasHabiles(resultado, d.diasHabiles);
  return resultado;
}
