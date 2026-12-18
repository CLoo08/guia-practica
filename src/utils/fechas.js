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

/** Suma (o resta, si es negativo) días de lunes a viernes. */
export function sumarDiasHabiles(fecha, dias) {
  let resultado = fecha;
  const paso = Math.sign(dias);
  for (let restantes = Math.abs(dias); restantes > 0; ) {
    resultado = sumarDias(resultado, paso);
    const dia = resultado.getUTCDay();
    if (dia !== 0 && dia !== 6) restantes--;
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
