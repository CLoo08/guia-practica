// El anteproyecto (o propuesta) de práctica profesional de cada facultad, según
// su documentación oficial (revisada en diciembre de 2026). Lo usa la página
// Anteproyecto: cada facultad ve solo su estructura y las secciones que le
// aplican. `seccion` enlaza una parte con su explicación en la página.

const FUENTE_FISC = {
  texto: 'Instructivo de trabajo de graduación de la FISC',
  href: 'https://fisc.utp.ac.pa/sites/fisc.utp.ac.pa/files/pdf/Instructivo%20Completo%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf',
};
const FUENTE_FIE = {
  texto: 'Guía para la práctica profesional de la FIE (2021)',
  href: 'https://fie.utp.ac.pa/sites/fie.utp.ac.pa/files/documentos/2021/pdf/guia-practica-profesional-ver-03-2021.pdf',
};
const FUENTE_FII = {
  texto: 'Guía para realizar el trabajo de graduación de la FII (2026)',
  href: 'https://fii.utp.ac.pa/sites/fii.utp.ac.pa/files/documentos/2026/pdf/guia_para_realizar_trabajo_de_graduacion.pdf',
};
const FUENTE_FIM = {
  texto: 'Procedimiento de práctica profesional de la FIM (2022)',
  href: 'https://fim.utp.ac.pa/sites/fim.utp.ac.pa/files/documentos/2022/pdf/pdf-fim-procedimientos-practica-profesional.pdf',
};
const FUENTE_FIC = {
  texto: 'Reglamento de Trabajo de Graduación de la FIC (2022), art. 50 y 51',
  href: 'https://fic.utp.ac.pa/sites/fic.utp.ac.pa/files/documentos/2022/pdf/nuevo_reglamento_de_trabajos_de_graduacion_2022.pdf',
};

// Portada general: `campo: true` marca los datos que el estudiante reemplaza.
const portadaGeneral = (documento) => [
  { texto: 'UNIVERSIDAD TECNOLÓGICA DE PANAMÁ' },
  { texto: 'FACULTAD', campo: true },
  { texto: 'TÍTULO', campo: true },
  { texto: documento },
  { texto: 'ASESOR' },
  { texto: 'NOMBRE DEL ASESOR', campo: true },
  { texto: 'ESTUDIANTE' },
  { texto: 'NOMBRE DEL ESTUDIANTE', campo: true },
  { texto: 'TRABAJO DE GRADUACIÓN PARA OPTAR AL TÍTULO DE NOMBRE DEL TÍTULO' },
  { texto: '20XX', campo: true },
];

/**
 * @typedef {object} Parte
 * @property {string} titulo
 * @property {string} [detalle]
 * @property {string} [seccion] Id de la sección que la explica.
 *
 * @typedef {object} AnteproyectoFacultad
 * @property {string} documento Cómo llama la facultad al documento.
 * @property {string} intro Texto bajo el título de la página.
 * @property {{ texto: string, campo?: boolean }[] | null} portada Modelo de portada; null si no lleva.
 * @property {string} notaPortada
 * @property {Parte[]} partes
 * @property {string[]} notas Reglas generales del documento.
 * @property {string[]} secciones Ids de las secciones explicativas que se muestran, en orden.
 * @property {Record<string, string>} [titulos] Títulos de sección propios de la facultad.
 * @property {Record<string, string[]>} enTuFacultad Indicaciones propias para cada sección.
 * @property {{ titulo: string, items: string[] }} entrega Lo que se entrega junto con el documento.
 * @property {{ texto: string, href: string }[]} fuentes
 */

/** @type {Record<string, AnteproyectoFacultad>} */
export const anteproyectoPorFacultad = {
  sistemas: {
    documento: 'anteproyecto',
    intro: 'La estructura del anteproyecto de práctica profesional en la FISC, cómo redactar cada parte y ejemplos que puedes tomar como referencia.',
    portada: [
      { texto: 'UNIVERSIDAD TECNOLÓGICA DE PANAMÁ' },
      { texto: 'FACULTAD', campo: true },
      { texto: 'TÍTULO DEL ANTEPROYECTO', campo: true },
      { texto: 'ANTEPROYECTO DE TRABAJO DE GRADUACIÓN PRÁCTICA PROFESIONAL' },
      { texto: 'ASESOR' },
      { texto: 'NOMBRE DEL ASESOR', campo: true },
      { texto: 'INTEGRANTE' },
      { texto: 'NOMBRE DEL INTEGRANTE', campo: true },
      { texto: 'TRABAJO DE GRADUACIÓN PARA OPTAR AL TÍTULO DE NOMBRE DEL TÍTULO (LICENCIATURA O INGENIERÍA EN ...)' },
      { texto: '20XX', campo: true },
    ],
    notaPortada: 'Con los datos de la muestra.',
    partes: [
      { titulo: 'Portada', detalle: 'Con los datos de la muestra.' },
      { titulo: 'Formulario de registro oficial del tema', detalle: 'Firmado por ti (o los integrantes) y por el asesor propuesto.' },
      { titulo: 'Índice', detalle: 'Cuenta desde la página del índice hasta la última (posiblemente la carta de autorización de la práctica profesional).' },
      { titulo: 'Introducción', detalle: 'Situación actual del sistema o proceso a crear, mejorar o reemplazar, y la nueva propuesta.', seccion: 'introduccion' },
      { titulo: 'Objetivos', detalle: 'Objetivo general y objetivos específicos.', seccion: 'objetivo-general' },
      { titulo: 'Plan de contenido', seccion: 'plan-contenido' },
      { titulo: 'Referencias y bibliografía', detalle: 'En formato APA. Mínimo 10 referencias, actualizadas (preferiblemente de los últimos 5 años).' },
      { titulo: 'Cronograma de actividades', seccion: 'cronograma-actividades' },
      { titulo: 'Herramientas de hardware y software', seccion: 'herramientas-hardware-software' },
      { titulo: 'Anexos', seccion: 'entrega' },
      { titulo: 'Créditos oficiales y formulario de verificación de requisitos', detalle: 'Ambos los emite Secretaría Académica.' },
      { titulo: 'Constancia de matrícula y pago del seguro estudiantil', detalle: 'Copia de cada integrante. La matrícula del trabajo de graduación debe cubrir el semestre en que desarrollas el proyecto.' },
      { titulo: 'Carta de la empresa' },
      { titulo: 'Carta de autorización' },
    ],
    notas: [
      'El instructivo de la facultad también pide el «programa de práctica profesional»: la empresa (nombre, ubicación y a qué se dedica), el puesto que ocuparás con tus posibles supervisores y las actividades que harás con tu grado de participación. Inclúyelo en la introducción.',
    ],
    secciones: [
      'introduccion',
      'objetivo-general',
      'ejemplos-objetivo-general',
      'objetivos-especificos',
      'ejemplos-objetivos-especificos',
      'plan-contenido',
      'cronograma-actividades',
      'ejemplos-cronogramas',
      'herramientas-hardware-software',
      'entrega',
    ],
    titulos: { entrega: 'Anexos' },
    enTuFacultad: {
      'cronograma-actividades': [
        'Los meses y las semanas no llevan fechas del calendario: numéralos como Mes 1, Mes 2 y Semana 1, Semana 2.',
      ],
      'herramientas-hardware-software': [
        'El instructivo pide explicar por qué elegiste cada herramienta de software y la configuración del equipo, y el formulario de verificación pide el software a utilizar y el hardware mínimo requerido.',
      ],
    },
    entrega: {
      titulo: 'Los anexos son documentos que complementan el contenido principal. Cuando entregues el anteproyecto para iniciar la práctica profesional, incluye:',
      items: [
        'Créditos oficiales originales y formulario de verificación de requisitos para trabajo de graduación (Secretaría Académica).',
        'Copia de la constancia de matrícula del trabajo de graduación y del pago del seguro estudiantil de cada integrante.',
        'Carta original de la empresa.',
        'Carta de autorización de la práctica profesional emitida por la facultad.',
      ],
    },
    fuentes: [FUENTE_FISC],
  },

  electrica: {
    documento: 'propuesta',
    intro: 'En la FIE el anteproyecto se llama propuesta de práctica profesional. Aquí tienes su estructura, cómo redactar cada parte y ejemplos.',
    portada: portadaGeneral('PROPUESTA DE PRÁCTICA PROFESIONAL'),
    notaPortada: 'La hoja de presentación no se numera, pero cuenta como la página i.',
    partes: [
      { titulo: 'Hoja de presentación', detalle: 'No se numera, pero cuenta como la página i.' },
      { titulo: 'Tabla de contenido', detalle: 'Página ii, con las secciones de la propuesta y su número de página.' },
      { titulo: 'Título e introducción', detalle: '«Propuesta de práctica profesional en la empresa X», al inicio de la página 1. La introducción va debajo, sin el título «Introducción».', seccion: 'introduccion' },
      { titulo: 'Descripción de la empresa y del departamento', seccion: 'descripcion-empresa' },
      { titulo: 'Objetivo general, objetivos específicos y aportes', detalle: 'Con una tabla de tres columnas: objetivo específico, actividades relacionadas y aportes o productos finales.', seccion: 'tabla-objetivos' },
      { titulo: 'Antecedentes de los proyectos y actividades', detalle: 'Las condiciones iniciales: si el proyecto es parte o continuación de otro mayor y si las tareas ya existían en la empresa o son nuevas.' },
      { titulo: 'Justificación', seccion: 'justificacion' },
      { titulo: 'Descripción de las actividades de la práctica', seccion: 'descripcion-actividades' },
      { titulo: 'Limitaciones', seccion: 'limitaciones' },
      { titulo: 'Cronograma', seccion: 'cronograma-actividades' },
      { titulo: 'Referencias', detalle: 'En formato numérico, como en los ejemplos de la guía de la facultad (estilo IEEE).' },
    ],
    notas: [
      'El orden de las secciones no es estricto mientras el documento tenga un flujo lógico. Cada sección lleva su encabezado.',
      'Usa el mismo formato que el informe final: Times New Roman 12, interlineado 1.15, márgenes de 1" y el izquierdo de 1.2".',
    ],
    secciones: [
      'introduccion',
      'descripcion-empresa',
      'objetivo-general',
      'ejemplos-objetivo-general',
      'objetivos-especificos',
      'ejemplos-objetivos-especificos',
      'tabla-objetivos',
      'justificacion',
      'descripcion-actividades',
      'limitaciones',
      'cronograma-actividades',
      'ejemplos-cronogramas',
      'entrega',
    ],
    enTuFacultad: {
      introduccion: [
        'No escribas el título «Introducción»: empieza indicando que el documento es una propuesta de práctica profesional, en qué empresa y en qué departamento.',
        'Luego describe en general los proyectos y tareas que esperas realizar, la duración de la práctica y su importancia.',
      ],
      'objetivo-general': [
        'Los objetivos son lo que tú esperas lograr en la práctica, no los objetivos de la empresa ni los del proyecto.',
      ],
      'cronograma-actividades': [
        'Puede organizarse por semanas, de preferencia en un diagrama de Gantt, y debe incluir el tiempo para escribir el informe final.',
      ],
      limitaciones: [
        'Indica, si existen, qué no se incluirá, las condiciones de las actividades y los datos que son confidenciales.',
      ],
    },
    entrega: {
      titulo: 'Tu asesor envía la propuesta en PDF con el formulario en línea F3 (Solicitud de aprobación de propuesta), junto con:',
      items: [
        'El formulario de solicitud de trabajo de graduación firmado por ti, con el visto bueno de tu asesor, los datos de tu supervisor y el periodo de la práctica.',
        'La nota de aceptación del asesor, en la que confirma que revisó la propuesta.',
        'La nota de aceptación de la empresa.',
      ],
    },
    fuentes: [FUENTE_FIE],
  },

  industrial: {
    documento: 'anteproyecto',
    intro: 'La estructura del anteproyecto de práctica profesional en la FII, cómo redactar cada parte y ejemplos.',
    portada: [
      { texto: 'UNIVERSIDAD TECNOLÓGICA DE PANAMÁ' },
      { texto: 'FACULTAD DE INGENIERÍA INDUSTRIAL' },
      { texto: 'SEDE', campo: true },
      { texto: 'CARRERA', campo: true },
      { texto: 'TRABAJO DE GRADUACIÓN (PRÁCTICA PROFESIONAL) PARA OPTAR POR EL TÍTULO DE LICENCIATURA EN ...' },
      { texto: 'TÍTULO DEL TRABAJO DE GRADUACIÓN', campo: true },
      { texto: 'PRESENTADO POR: NOMBRE DEL ESTUDIANTE', campo: true },
      { texto: 'CID:', campo: true },
      { texto: 'PROFESOR(A) ASESOR(A): NOMBRE DEL PROFESOR', campo: true },
      { texto: 'PANAMÁ, _ DE MES DE 20_', campo: true },
    ],
    notaPortada: 'Según el anexo 4 de la guía de la facultad.',
    partes: [
      { titulo: 'Página de presentación' },
      { titulo: 'Índice', detalle: 'Con las páginas numeradas.' },
      { titulo: 'Introducción', detalle: 'Breve, en tiempo futuro.', seccion: 'introduccion' },
      { titulo: 'Antecedentes de la empresa', seccion: 'descripcion-empresa' },
      { titulo: 'Generalidades del proyecto', detalle: 'Los departamentos o procesos relacionados con el tema, el planteamiento del problema (enunciado y formulación) y los objetivos (general y específicos).', seccion: 'planteamiento-problema' },
      { titulo: 'Metodología', detalle: 'Procedimiento y fuentes de información (primarias y secundarias).', seccion: 'metodologia' },
      { titulo: 'Cronograma de actividades', seccion: 'cronograma-actividades' },
      { titulo: 'Presupuesto', seccion: 'presupuesto' },
    ],
    notas: [
      'El anteproyecto de práctica profesional no lleva justificación, delimitaciones ni limitaciones (las fija el convenio con la empresa), ni marco de referencia ni estructura capitular.',
      'Se organiza en secciones y subsecciones, no en capítulos, y se redacta en tercera persona.',
      'Las referencias que uses van en formato APA o IEEE.',
    ],
    secciones: [
      'introduccion',
      'descripcion-empresa',
      'planteamiento-problema',
      'objetivo-general',
      'ejemplos-objetivo-general',
      'objetivos-especificos',
      'ejemplos-objetivos-especificos',
      'metodologia',
      'cronograma-actividades',
      'ejemplos-cronogramas',
      'presupuesto',
      'entrega',
    ],
    titulos: { 'descripcion-empresa': 'Antecedentes de la empresa' },
    enTuFacultad: {
      introduccion: [
        'Presenta el contenido del documento y explica de forma breve los antecedentes del tema y su importancia. Escríbela en tiempo futuro: en el informe final la reescribirás en pasado.',
      ],
      'descripcion-empresa': [
        'Describe la historia, la misión, la visión, los objetivos y la estructura organizacional de la empresa. Por confidencialidad, no muestres nombres ni fotos de personas.',
      ],
      'objetivo-general': [
        'Plantea un solo objetivo general, con un solo verbo, que refleje la esencia del planteamiento del problema y el título del proyecto.',
      ],
      'cronograma-actividades': [
        'Organízalo por mes de forma genérica (Mes 1, Mes 2…). Las actividades responden a los objetivos específicos y la última es el entregable final.',
      ],
    },
    entrega: {
      titulo: 'Envía al correo pregrado.fii@utp.ac.pa, junto con el anteproyecto:',
      items: [
        'El formulario de solicitud de trabajo de graduación, dirigido al decano y firmado por ti y tu asesor.',
        'La constancia de matrícula del trabajo de graduación y del pago del seguro estudiantil.',
        'La carta de autorización del coordinador de carrera.',
        'La carta de la empresa dirigida al coordinador: el tema, tu nombre, el nombre y cargo de tu supervisor, y el nombre y la cédula del representante legal y el RUC de la empresa (con ellos se prepara el convenio).',
      ],
    },
    fuentes: [FUENTE_FII],
  },

  mecanica: {
    documento: 'propuesta',
    intro: 'En la FIM el anteproyecto se llama propuesta de práctica profesional. Aquí tienes su estructura, cómo redactar cada parte y ejemplos.',
    portada: portadaGeneral('PROPUESTA DE PRÁCTICA PROFESIONAL'),
    notaPortada: 'La facultad no publica un modelo: confirma el formato con tu asesor.',
    partes: [
      { titulo: 'Portada de presentación' },
      { titulo: 'Descripción de la empresa', detalle: 'Nombre, ubicación y funciones de la empresa.', seccion: 'descripcion-empresa' },
      {
        titulo: 'Descripción de la práctica profesional',
        detalle: 'Puesto, horario, nombre y cargo del supervisor (con su currículum y copias de su diploma e idoneidad), actividades, objetivos generales y específicos, justificación, delimitaciones y metodología.',
        seccion: 'descripcion-actividades',
      },
      { titulo: 'Estructura capitular', seccion: 'plan-contenido' },
      { titulo: 'Cronograma de actividades', detalle: 'En formato Gantt.', seccion: 'cronograma-actividades' },
      { titulo: 'Referencias bibliográficas', detalle: 'En formato APA, 7.ª edición.' },
      { titulo: 'Anexos' },
    ],
    notas: ['La propuesta se elabora en conjunto con tu asesor y con el ingeniero que la empresa asigne como tu supervisor.'],
    secciones: [
      'descripcion-empresa',
      'descripcion-actividades',
      'objetivo-general',
      'ejemplos-objetivo-general',
      'objetivos-especificos',
      'ejemplos-objetivos-especificos',
      'justificacion',
      'limitaciones',
      'metodologia',
      'plan-contenido',
      'cronograma-actividades',
      'ejemplos-cronogramas',
      'entrega',
    ],
    titulos: { 'plan-contenido': 'Estructura capitular', limitaciones: 'Delimitaciones' },
    enTuFacultad: {},
    entrega: {
      titulo: 'Envía la propuesta a academica.fim@utp.ac.pa con:',
      items: [
        'Una nota dirigida a la Vicedecana Académica, firmada por ti y tu asesor, en la que sometes la propuesta a evaluación ante la Comisión Evaluadora.',
      ],
    },
    fuentes: [FUENTE_FIM],
  },

  cienciasytecnologia: {
    documento: 'propuesta',
    intro: 'En la Facultad de Ciencias y Tecnología el anteproyecto se llama propuesta de práctica profesional. Aquí tienes su estructura y cómo redactar cada parte.',
    portada: portadaGeneral('PROPUESTA DE PRÁCTICA PROFESIONAL'),
    notaPortada: 'La facultad no publica un modelo: confirma el formato con tu asesor.',
    partes: [
      { titulo: 'Página de presentación' },
      { titulo: 'Justificación', seccion: 'justificacion' },
      { titulo: 'Objetivos generales y específicos', seccion: 'objetivo-general' },
      { titulo: 'Datos de la empresa', detalle: 'Nombre, dirección y teléfonos, con una explicación de su actividad.', seccion: 'descripcion-empresa' },
      { titulo: 'Descripción del puesto', detalle: 'Con tu posible supervisor y tus jefes inmediatos.', seccion: 'descripcion-actividades' },
      { titulo: 'Datos del supervisor', detalle: 'Nombre, cargo y teléfonos, y su carta de aceptación.' },
      { titulo: 'Descripción de las actividades', detalle: 'Procesos, diseños, instalaciones, estudios, etc.', seccion: 'descripcion-actividades' },
      { titulo: 'Carta de intención de la empresa', detalle: 'En hoja membretada.' },
      { titulo: 'Nombre de tu asesor y su aceptación' },
      { titulo: 'Póliza de seguro a tu nombre' },
    ],
    notas: ['La propuesta se elabora con la ayuda de tu asesor y de tu supervisor en la empresa. La propuesta aprobada irá después en los anexos del informe final.'],
    secciones: [
      'justificacion',
      'objetivo-general',
      'ejemplos-objetivo-general',
      'objetivos-especificos',
      'ejemplos-objetivos-especificos',
      'descripcion-empresa',
      'descripcion-actividades',
      'entrega',
    ],
    enTuFacultad: {},
    entrega: {
      titulo: 'Entrega en la Secretaría Académica:',
      items: [
        'El formulario CyT 4 (Solicitud de aprobación de práctica profesional).',
        'Tres copias de la propuesta.',
      ],
    },
    fuentes: [
      { texto: 'Pasos de la facultad', href: '/facultad/cienciasytecnologia/pasos#propuesta' },
      { texto: 'Formularios de trabajo de graduación (CyT 4)', href: '/documentos/cienciasytecnologia/formularios-trabajo-graduacion-cyt.pdf' },
    ],
  },

  civil: {
    documento: 'solicitud',
    intro: 'En la FIC la práctica profesional no lleva anteproyecto: se aprueba con una solicitud que describe en detalle las actividades que harás. Aquí tienes qué incluye y cómo redactar la descripción.',
    portada: null,
    notaPortada: '',
    partes: [
      { titulo: 'Formulario de solicitud de práctica profesional', detalle: 'Firmado por tu asesor y tu supervisor, con una descripción detallada de las actividades que harás.', seccion: 'descripcion-actividades' },
      { titulo: 'Datos generales de la empresa o institución', detalle: 'Firmados por una persona responsable, en papel membretado.' },
      { titulo: 'Condiciones de trabajo acordadas con la empresa', detalle: 'En papel membretado: tu horario y que te aceptan por un periodo de 6 meses.' },
      { titulo: 'Certificación del coordinador de carrera' },
      { titulo: 'Créditos no oficiales' },
      { titulo: 'Currículum de tu supervisor y copia de su certificado de idoneidad', detalle: 'El currículum, en español.' },
    ],
    notas: [
      'Envía todo en un solo PDF, en este orden, al correo tgraduacion.fic@utp.ac.pa.',
      'Los seis meses de la práctica se cuentan desde que la Secretaría Académica recibe conforme tu solicitud, si la comisión la aprueba.',
    ],
    secciones: ['descripcion-actividades'],
    titulos: { 'descripcion-actividades': 'Cómo describir tus actividades' },
    enTuFacultad: {
      'descripcion-actividades': [
        'Durante la práctica tus funciones serán las aprobadas en la solicitud, así que describe todo lo que esperas hacer.',
        'Esta descripción será la base de los capítulos 1 (Objetivos y descripción general) y 2 (Funciones desempeñadas) del informe final.',
      ],
    },
    entrega: { titulo: '', items: [] },
    fuentes: [FUENTE_FIC],
  },
};
