// Hitos del planificador de fechas de cada facultad. Cada plazo sale de lo que
// dicen sus pasos (src/content/pasos/<slug>.mdx): si cambia allá, cámbialo aquí.
//
// Cada hito se calcula desde una de dos fechas que pone el estudiante:
// - desde: 'inicio'       → fecha de inicio de la práctica (obligatoria).
// - desde: 'sustentacion' → fecha en que quiere sustentar (opcional; si no la
//   pone, esos hitos no se muestran).
//
// El desplazamiento combina, en este orden:
// - meses: n            → n meses después (el día se ajusta al último del mes si no existe).
// - diasCalendario: n   → n días (negativo = antes).
// - diasHabiles: n      → n días de lunes a viernes (no descuenta feriados).
// Con `hasta` (mismo formato) el hito es un rango: «entre la fecha y hasta».
//
// `paso` es el id del paso que lo explica: el build falla si no existe.

/**
 * @typedef {{ meses?: number, diasCalendario?: number, diasHabiles?: number }} Desplazamiento
 * @typedef {Desplazamiento & {
 *   titulo: string, detalle?: string, paso: string,
 *   desde: 'inicio' | 'sustentacion', hasta?: Desplazamiento,
 *   tipo?: 'limite' | 'hito',
 * }} Hito
 * @typedef {{
 *   inicio: { etiqueta: string, ayuda: string, paso: string },
 *   sustentacion?: { ayuda: string },
 *   hitos: Hito[],
 *   nota?: string,
 * }} Plan
 */

/** Seis evaluaciones mensuales, al cumplirse cada mes de práctica. */
const evaluacionesMensuales = (paso, detalle) =>
  Array.from({ length: 6 }, (_, i) => ({
    titulo: `Evaluación mensual ${i + 1} de 6`,
    detalle,
    paso,
    desde: 'inicio',
    meses: i + 1,
  }));

/** Fin de una práctica de seis meses. */
const finSeisMeses = (paso, detalle) => ({
  titulo: 'Terminas los seis meses de práctica',
  detalle,
  paso,
  desde: 'inicio',
  meses: 6,
  tipo: 'hito',
});

/** @type {Record<string, Plan>} */
export const planes = {
  sistemas: {
    inicio: {
      etiqueta: 'Fecha de inicio de la práctica',
      ayuda: 'El día en que empiezas en la empresa, después de que aprueban tu anteproyecto y firmas el convenio.',
      paso: 'firma-contratos',
    },
    hitos: evaluacionesMensuales(
      'evaluaciones-mensuales',
      'Tu supervisor llena la evaluación y tú le envías una foto a tu asesor. Guárdala: van anexadas al anteproyecto final.',
    ),
    // TODO: los pasos de Sistemas no dicen cuánto dura la práctica ni los
    // plazos de la sustentación. Agregar esos hitos cuando se confirmen.
  },

  cienciasytecnologia: {
    inicio: {
      etiqueta: 'Fecha de inicio de la práctica',
      ayuda: 'La que indica la nota de la empresa que entregas en la Secretaría Académica con el convenio firmado.',
      paso: 'convenio',
    },
    sustentacion: { ayuda: 'La fecha que propones en el formulario CyT 4-5.' },
    hitos: [
      ...evaluacionesMensuales('evaluaciones-mensuales', 'Tu supervisor llena el CyT 4-3 en línea y tu asesor lo firma.'),
      finSeisMeses('busqueda-empresa', 'No menos de 130 días hábiles de 8 horas.'),
      {
        titulo: 'Último día para entregar el informe (CyT 4-4)',
        detalle: 'Máximo 45 días calendario después de terminar la práctica, en tres ejemplares sin empastar.',
        paso: 'informe-final',
        desde: 'inicio',
        meses: 6,
        diasCalendario: 45,
        tipo: 'limite',
      },
      {
        titulo: 'Último día para solicitar la sustentación (CyT 4-5)',
        detalle: 'Al menos 8 días antes de la fecha, con un original y dos copias del trabajo.',
        paso: 'sustentacion',
        desde: 'sustentacion',
        diasCalendario: -8,
        tipo: 'limite',
      },
    ],
  },

  civil: {
    inicio: {
      etiqueta: 'Fecha oficial de inicio',
      ayuda: 'El día en que la Secretaría Académica recibió conforme tu propuesta, si la comisión la aprueba.',
      paso: 'aprobacion',
    },
    sustentacion: { ayuda: 'La fecha que quieres pedir en el decanato.' },
    hitos: [
      {
        titulo: 'Primera evaluación del supervisor (FIC-PP-01)',
        detalle: 'Al completar el 50 % del tiempo de la práctica. Llévala a la Secretaría Académica.',
        paso: 'evaluaciones-supervisor',
        desde: 'inicio',
        meses: 3,
      },
      {
        ...finSeisMeses('busqueda-empresa', 'No menos de 130 días hábiles de 8 horas.'),
        titulo: 'Terminas la práctica y segunda evaluación (FIC-PP-01)',
      },
      {
        titulo: 'Último día para solicitar la sustentación',
        detalle: 'Al menos 10 días hábiles antes, en el decanato y con el visto bueno de tu asesor.',
        paso: 'solicitud-sustentacion',
        desde: 'sustentacion',
        diasHabiles: -10,
        tipo: 'limite',
      },
    ],
  },

  electrica: {
    inicio: {
      etiqueta: 'Fecha de inicio de la práctica',
      ayuda: 'La práctica empieza solo después de que el comité aprueba la propuesta y se firma el convenio.',
      paso: 'convenio-practica',
    },
    hitos: [
      ...evaluacionesMensuales(
        'evaluaciones-mensuales',
        'Tu supervisor la llena, tu asesor la firma y la sube con el formulario F4.',
      ),
      finSeisMeses('busqueda-empresa', 'Después redactas el informe final y se lo entregas a tu asesor.'),
    ],
  },

  industrial: {
    inicio: {
      etiqueta: 'Fecha de aprobación de la propuesta',
      ayuda: 'En Industrial, la práctica empieza en la fecha de aprobación de la propuesta.',
      paso: 'convenio-inicio',
    },
    sustentacion: { ayuda: 'La fecha en que te gustaría sustentar.' },
    hitos: [
      ...evaluacionesMensuales(
        'evaluaciones-mensuales',
        'Tu supervisor la guarda en PDF y se la envía por correo a tu asesor.',
      ),
      finSeisMeses('empresa-asesor'),
      {
        titulo: 'Tu asesor envía el informe y pide la sustentación',
        detalle:
          'El Vicedecano Académico fija la fecha entre 8 y 15 días hábiles después de la entrega, así que el informe debe salir en este rango.',
        paso: 'solicitud-sustentacion',
        desde: 'sustentacion',
        diasHabiles: -15,
        hasta: { diasHabiles: -8 },
        tipo: 'limite',
      },
    ],
  },

  mecanica: {
    inicio: {
      etiqueta: 'Fecha de inicio de la práctica',
      ayuda: 'Los seis meses empiezan cuando se aprueba tu tema y se confecciona el convenio.',
      paso: 'aprobacion-convenio',
    },
    hitos: [
      ...evaluacionesMensuales(
        'evaluaciones-mensuales',
        'Necesitarás las seis para solicitar la sustentación.',
      ),
      finSeisMeses('informe-final', 'Después redactas el informe final.'),
    ],
  },
};
