// Preguntas frecuentes. Las respuestas resumen lo que ya dicen los pasos de
// cada facultad (src/content/pasos/<slug>.mdx): si cambia un plazo o un
// requisito allá, hay que cambiarlo también aquí.
//
// `respuesta` es HTML sencillo. `paso` (opcional) es el id del paso donde se
// explica con detalle: la página agrega el enlace y el build falla si no existe.

/**
 * @typedef {object} Pregunta
 * @property {string} pregunta
 * @property {string} respuesta
 * @property {string} [paso]
 */

/** @type {Pregunta[]} Válidas para todas las facultades. */
export const comunes = [
  {
    pregunta: '¿Esta guía reemplaza el reglamento de mi facultad o a mi asesor?',
    respuesta:
      'No. GuíaPráctica resume el proceso para que sepas qué viene después, pero el reglamento de tu facultad y las indicaciones de tu asesor y de la Secretaría Académica tienen la última palabra. Si algo no coincide, confírmalo con ellos y avísanos en Sugerencias.',
  },
  {
    pregunta: '¿Dónde se guarda el avance que marco en los pasos?',
    respuesta:
      'En tu navegador. No hace falta crear una cuenta, pero si cambias de dispositivo o borras los datos del navegador, los pasos aparecerán sin marcar. Lo mismo pasa con la fecha que pongas en el planificador.',
  },
  {
    pregunta: '¿Qué diferencia hay entre el asesor y el supervisor?',
    respuesta:
      'El <strong>asesor</strong> es un profesor de la universidad que te orienta en el documento (anteproyecto o propuesta e informe final) y normalmente preside el tribunal de la sustentación. El <strong>supervisor</strong> es la persona de la empresa que dirige tu trabajo diario y llena tus evaluaciones.',
  },
  {
    pregunta: '¿Puedo elegir a cualquier profesor como asesor?',
    respuesta:
      'Debe ser un docente de la UTP con conocimiento o experiencia en el tema de tu práctica, y si es de tiempo parcial, debe estar asignado en el semestre en que se aprueba tu trabajo. En la página de Asesores puedes buscar a los docentes activos de tu facultad.',
  },
];

/** @type {Record<string, Pregunta[]>} Por facultad, con el slug de facultades.js. */
export const porFacultad = {
  sistemas: [
    {
      pregunta: '¿Cuánto tarda la aprobación de la carta de autorización?',
      respuesta:
        'Puede tardar hasta un mes, según el reglamento de la facultad. Suele ser más rápido en verano, cuando no hay clases regulares, que durante el semestre.',
      paso: 'aprobacion-carta',
    },
    {
      pregunta: '¿Cuántas evaluaciones mensuales necesito?',
      respuesta:
        'Seis. Tu supervisor llena una cada mes y tú se la envías a tu asesor. Guárdalas: van anexadas al informe final.',
      paso: 'evaluaciones-mensuales',
    },
    {
      pregunta: '¿Cuánto cuesta el seguro y cómo lo tramito?',
      respuesta:
        'El seguro contra accidentes cuesta B/. 3.00. Después de pagarlo, el formulario debe llevar la fecha, el sello y la firma del decano o vicedecano, y se envía todo en un solo correo a bienestar.estudiantil@utp.ac.pa.',
      paso: 'pago-seguro',
    },
    {
      pregunta: '¿Quiénes me evalúan en la sustentación?',
      respuesta: 'Dos evaluadores de la facultad y tu asesor. Los tres te hacen preguntas al final de la presentación.',
      paso: 'sustentacion',
    },
    {
      pregunta: '¿Tengo que imprimir el documento final?',
      respuesta:
        'No. El informe final corregido se entrega en formato digital al decanato, junto con la presentación que usaste en la sustentación.',
      paso: 'entrega-digital',
    },
  ],
  cienciasytecnologia: [
    {
      pregunta: '¿Cuánto dura la práctica?',
      respuesta: 'Seis meses a tiempo completo: no menos de 130 días hábiles de 8 horas. Es individual.',
      paso: 'busqueda-empresa',
    },
    {
      pregunta: '¿Puedo hacer la práctica si todavía me faltan materias?',
      respuesta:
        'Lo preferible es haber aprobado todas las asignaturas. En casos especiales se permite desde el último semestre si ya aprobaste las materias fundamentales del área de tu práctica. El índice mínimo es 1.00.',
      paso: 'requisitos',
    },
    {
      pregunta: '¿Cuándo me responden si aprueban mi propuesta?',
      respuesta:
        'La Secretaría Académica te notifica la decisión de la Comisión de Evaluación de Trabajos de Graduación unos 10 días hábiles después de entregar el formulario CyT 4.',
      paso: 'solicitud-aprobacion',
    },
    {
      pregunta: '¿Cuánto tiempo tengo para entregar el informe?',
      respuesta: 'Un máximo de 45 días calendario después de terminar la práctica, con el formulario CyT 4-4.',
      paso: 'informe-final',
    },
    {
      pregunta: '¿Con cuánta anticipación pido la sustentación?',
      respuesta:
        'Al menos 8 días antes de la fecha, con el formulario CyT 4-5. Si necesitas más tiempo, tú y tu asesor pueden pedir una prórroga al Vicedecano Académico (máximo 45 días calendario en total).',
      paso: 'sustentacion',
    },
    {
      pregunta: '¿Cómo se calcula mi nota?',
      respuesta:
        'Evaluaciones mensuales de la empresa: 35 %. Informe escrito: 35 %. Sustentación: 30 %.',
      paso: 'evaluacion-sustentacion',
    },
  ],
  civil: [
    {
      pregunta: '¿Cuánto dura la práctica?',
      respuesta: 'Seis meses a tiempo completo: no menos de 130 días hábiles de 8 horas. Es individual.',
      paso: 'busqueda-empresa',
    },
    {
      pregunta: '¿Desde cuándo cuentan los seis meses?',
      respuesta:
        'Si la comisión aprueba tu solicitud, desde el día en que la Secretaría Académica recibió conforme tu propuesta.',
      paso: 'aprobacion',
    },
    {
      pregunta: '¿La empresa me tiene que pagar?',
      respuesta: 'No necesariamente: la empresa decide si te paga o no durante la práctica.',
      paso: 'busqueda-empresa',
    },
    {
      pregunta: '¿Cuántas veces me evalúa el supervisor?',
      respuesta:
        'Dos: al completar el 50 % del tiempo de la práctica y al terminarla, con el formulario FIC-PP-01. Valen el 40 % de tu nota final.',
      paso: 'evaluaciones-supervisor',
    },
    {
      pregunta: '¿Con cuánta anticipación pido la sustentación?',
      respuesta: 'Al menos 10 días hábiles antes de la fecha que quieres, en el decanato y con el visto bueno de tu asesor.',
      paso: 'solicitud-sustentacion',
    },
    {
      pregunta: '¿Cuál es la nota mínima para aprobar?',
      respuesta:
        'C. La nota se compone de las evaluaciones del supervisor (40 %), el informe escrito (30 %) y la exposición oral (30 %).',
      paso: 'sustentacion',
    },
  ],
  electrica: [
    {
      pregunta: '¿Cuánto dura la práctica?',
      respuesta:
        'Seis meses a tiempo completo (no menos de 130 días hábiles de 8 horas), en una empresa o institución pública o privada, dentro o fuera del país.',
      paso: 'busqueda-empresa',
    },
    {
      pregunta: 'No tengo empresa, ¿qué hago?',
      respuesta:
        'Acércate a la Coordinación de Extensión de la facultad: tiene una base de datos con plazas de práctica profesional relacionadas con tu carrera.',
      paso: 'busqueda-empresa',
    },
    {
      pregunta: '¿Puedo empezar a trabajar en la empresa antes de que aprueben la propuesta?',
      respuesta: 'No como práctica: la práctica empieza solo después de que el comité apruebe la propuesta y se firme el convenio.',
      paso: 'convenio-practica',
    },
    {
      pregunta: '¿Qué nota necesito en las evaluaciones mensuales?',
      respuesta: 'Un promedio mínimo de 71 y no tener 40 en ningún aspecto evaluado.',
      paso: 'evaluaciones-mensuales',
    },
    {
      pregunta: '¿Cuánto porcentaje de similitud se permite en el antiplagio?',
      respuesta: 'Hasta 21 %.',
      paso: 'informe-final',
    },
  ],
  industrial: [
    {
      pregunta: '¿Cuánto dura la práctica?',
      respuesta: 'Seis meses, en una empresa privada o institución pública, dentro o fuera del país.',
      paso: 'empresa-asesor',
    },
    {
      pregunta: '¿Desde cuándo cuentan los seis meses?',
      respuesta: 'Desde la fecha de aprobación de la propuesta.',
      paso: 'convenio-inicio',
    },
    {
      pregunta: '¿Cuándo me responden si aprueban mi anteproyecto?',
      respuesta: 'El Comité de Trabajo de Graduación responde a más tardar en 15 días hábiles, a ti y a tu asesor.',
      paso: 'evaluacion-comite',
    },
    {
      pregunta: '¿Qué pasa si me devuelven el anteproyecto?',
      respuesta:
        'Te dirán las razones y deberás corregirlo y enviarlo de nuevo. Si lo aprueban, el tema es tuyo por hasta dos años.',
      paso: 'evaluacion-comite',
    },
    {
      pregunta: '¿Cuándo es la sustentación y cuánto dura?',
      respuesta:
        'Tú, tu asesor y los jurados acuerdan la fecha, entre 8 y 15 días hábiles después de que tu asesor entrega el informe. Expones durante un máximo de una hora y luego el tribunal pregunta por un máximo de otra hora.',
      paso: 'sustentacion',
    },
  ],
  mecanica: [
    {
      pregunta: '¿Qué materias debo tener aprobadas?',
      respuesta:
        'Todas hasta el cuarto año (ingenierías) o el tercer año (licenciaturas), con un índice de al menos 1.0.',
      paso: 'requisitos-academicos',
    },
    {
      pregunta: '¿Desde cuándo cuentan los seis meses?',
      respuesta: 'Desde que se aprueba tu tema y se confecciona el convenio.',
      paso: 'aprobacion-convenio',
    },
    {
      pregunta: '¿Necesito pagar un seguro?',
      respuesta:
        'Si tienes matrícula vigente, el seguro ya está incluido en tu constancia de matrícula; si no, cuesta B/. 3.00 por semestre. El documento se pide a bienestar.estudiantil@utp.ac.pa.',
      paso: 'seguro',
    },
    {
      pregunta: '¿Cuántas evaluaciones mensuales necesito?',
      respuesta: 'Las seis: sin ellas no puedes solicitar la sustentación.',
      paso: 'evaluaciones-mensuales',
    },
    {
      pregunta: '¿Cuánto porcentaje de similitud se permite en el antiplagio?',
      respuesta: 'Hasta 21 % para que se apruebe la sustentación.',
      paso: 'solicitud-sustentacion',
    },
  ],
};
