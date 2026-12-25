// Casos de la página «Si algo sale mal». Los consejos son generales; lo propio
// de cada facultad va en `facultades` y sale de sus pasos
// (src/content/pasos/<slug>.mdx). `paso` es el id del paso que lo explica: el
// build falla si no existe.

/**
 * @typedef {object} Caso
 * @property {string} id
 * @property {string} titulo
 * @property {string} senal Cómo se ve el problema.
 * @property {string[]} consejos Qué hacer, en orden.
 * @property {Record<string, { texto: string, paso?: string }>} [facultades]
 * @property {{ texto: string, pagina: string }} [enlace] Página de la guía que ayuda (ruta sin el prefijo de la facultad).
 */

/** @type {Caso[]} */
export const casos = [
  {
    id: 'sin-empresa',
    titulo: 'No encuentro empresa',
    senal: 'Llevas semanas enviando solicitudes y nadie responde, o no encuentras plazas de tu carrera.',
    consejos: [
      'Revisa tu currículum y tu carta: pide a un profesor o a un compañero que ya consiguió plaza que los lea.',
      'Amplía la búsqueda: instituciones públicas, empresas fuera de la ciudad, laboratorios o proyectos de investigación, si tu facultad los acepta.',
      'Pregunta en tu coordinación de carrera y a tus profesores: muchas plazas llegan por contacto directo.',
      'Escribe a empresas aunque no tengan una plaza publicada, explicando qué es la práctica profesional.',
    ],
    facultades: {
      electrica: {
        texto: 'La Coordinación de Extensión de la facultad maneja una base de datos con plazas de práctica relacionadas con tu carrera.',
        paso: 'busqueda-empresa',
      },
    },
    enlace: { texto: 'Cómo preparar el currículum y la entrevista', pagina: '/conseguir-practica' },
  },
  {
    id: 'aprobacion-tarda',
    titulo: 'La aprobación de mi anteproyecto o propuesta tarda',
    senal: 'Ya entregaste y no te han respondido, y la empresa pregunta cuándo empiezas.',
    consejos: [
      'Averigua cuánto tarda normalmente en tu facultad (abajo, si lo publica) antes de preocuparte.',
      'Pasado ese plazo, escribe a la Secretaría Académica o al correo de trabajos de graduación con tu nombre, cédula, carrera, el título de tu trabajo y la fecha en que lo entregaste.',
      'Mantén informada a la empresa: diles que la universidad está revisando la propuesta y cuándo esperas respuesta.',
      'No empieces la práctica como trabajo de graduación sin la aprobación: lo que hagas antes podría no contar.',
    ],
    facultades: {
      sistemas: {
        texto: 'La aprobación puede tardar hasta un mes. Suele ser más rápida en verano, cuando no hay clases regulares.',
        paso: 'aprobacion-carta',
      },
      cienciasytecnologia: {
        texto: 'La Secretaría Académica te notifica la decisión unos 10 días hábiles después de entregar el formulario CyT 4.',
        paso: 'solicitud-aprobacion',
      },
      industrial: {
        texto: 'El Comité de Trabajo de Graduación responde a más tardar en 15 días hábiles.',
        paso: 'evaluacion-comite',
      },
      electrica: {
        texto: 'La práctica empieza solo después de que el comité apruebe la propuesta; la respuesta llega por correo desde tgraduacion.fie@utp.ac.pa.',
        paso: 'convenio-practica',
      },
    },
  },
  {
    id: 'rechazo',
    titulo: 'Rechazaron mi anteproyecto o propuesta',
    senal: 'Te llegó una respuesta negativa o una lista de correcciones.',
    consejos: [
      'Lee con calma las observaciones: casi siempre dicen exactamente qué hay que cambiar.',
      'Reúnete con tu asesor para revisarlas juntos y decidir cómo corregir cada una.',
      'Corrige todo lo que te pidieron, no solo una parte, y haz una lista de los cambios para enviarla con la nueva versión.',
      'Si una observación no está clara, pregunta por escrito antes de volver a entregar.',
    ],
    facultades: {
      industrial: {
        texto: 'Si lo devuelven, te dicen las razones y debes corregirlo y enviarlo de nuevo. Si lo aprueban, puede venir con observaciones que debes tomar en cuenta.',
        paso: 'evaluacion-comite',
      },
    },
    enlace: { texto: 'Cómo redactar el anteproyecto', pagina: '/anteproyecto' },
  },
  {
    id: 'asesor-no-responde',
    titulo: 'Mi asesor no responde',
    senal: 'Pasan días sin respuesta a tus correos y se acercan fechas de entrega.',
    consejos: [
      'Escribe un correo corto con un asunto claro, lo que necesitas y para cuándo. Adjunta el documento si es una revisión.',
      'Propón dos o tres horarios concretos para reunirse, en persona o por videollamada.',
      'Pregunta por su horario de atención y búscalo allí; los profesores de tiempo parcial no siempre leen el correo a diario.',
      'Si después de varios intentos no responde, habla con tu coordinador de carrera. Si necesitas cambiar de asesor, pregunta en la Secretaría Académica cómo se hace en tu facultad.',
    ],
    enlace: { texto: 'Cómo trabajar con tu asesor', pagina: '/tips#asesor' },
  },
  {
    id: 'tareas',
    titulo: 'En la empresa me ponen tareas que no son de mi carrera',
    senal: 'Pasas los días en tareas administrativas o repetitivas que no tienen que ver con tu proyecto.',
    consejos: [
      'Anota qué haces cada día y cuánto tiempo te lleva: lo necesitarás para la conversación y para el informe.',
      'Habla con tu supervisor: recuérdale el proyecto y las actividades que se acordaron cuando te aceptaron.',
      'Cuéntaselo a tu asesor. La práctica tiene que ser de tu área para que cuente como trabajo de graduación.',
      'Si nada cambia, tu asesor y la facultad pueden comunicarse con la empresa.',
    ],
    facultades: {
      electrica: {
        texto: 'Debes realizar tareas variadas propias de tu carrera (diseño, análisis, instalación, mediciones, configuración de equipos, planes de mantenimiento), no una sola actividad repetitiva.',
        paso: 'busqueda-empresa',
      },
    },
  },
  {
    id: 'evaluaciones',
    titulo: 'Mi supervisor no llena las evaluaciones',
    senal: 'Termina el mes y la evaluación sigue pendiente.',
    consejos: [
      'Pon las fechas de las evaluaciones en tu calendario y recuérdale a tu supervisor unos días antes.',
      'Llévale el formulario listo, con tus datos y el periodo ya escritos, para que solo tenga que evaluar y firmar.',
      'No dejes que se acumulen: es más fácil conseguir una evaluación al mes que seis al final.',
      'Si se retrasa más de unas semanas, avísale a tu asesor.',
    ],
    enlace: { texto: 'Calcula las fechas de tus evaluaciones', pagina: '/planificador' },
  },
  {
    id: 'termina-antes',
    titulo: 'La práctica termina antes de tiempo',
    senal: 'La empresa cancela tu práctica, cierra el proyecto o tú tienes que dejarla.',
    consejos: [
      'Avisa de inmediato a tu asesor y a la Secretaría Académica, antes de tomar cualquier decisión.',
      'Pide a la empresa una carta con las fechas en que estuviste y las actividades que hiciste, y guarda las evaluaciones que ya tengas.',
      'Pregunta en la facultad qué opciones tienes: si puedes continuar en otra empresa, qué pasa con el tiempo que ya cumpliste y qué trámites debes hacer.',
      'Guarda por escrito todo lo que te digan, con fecha.',
    ],
  },
  {
    id: 'plazo-informe',
    titulo: 'No voy a llegar a tiempo con el informe',
    senal: 'Se acerca la fecha límite de entrega y te falta mucho.',
    consejos: [
      'Habla con tu asesor antes de que venza el plazo, no después.',
      'Pregunta si existe una prórroga y qué hay que hacer para pedirla.',
      'Mientras tanto, prioriza las partes que más pesan en la evaluación y deja los detalles de formato para el final.',
    ],
    facultades: {
      cienciasytecnologia: {
        texto: 'Tienes un máximo de 45 días calendario después de terminar la práctica. Si necesitas más tiempo, tú y tu asesor pueden pedir una prórroga al Vicedecano Académico (máximo 45 días calendario en total).',
        paso: 'sustentacion',
      },
      sistemas: {
        texto: 'El informe se entrega para la revisión del tribunal a más tardar seis meses después de terminar la práctica, según el instructivo de la facultad.',
      },
    },
    enlace: { texto: 'Organiza tus fechas con el planificador', pagina: '/planificador' },
  },
  {
    id: 'antiplagio',
    titulo: 'El antiplagio da un porcentaje alto',
    senal: 'El informe superó el porcentaje de similitud permitido.',
    consejos: [
      'Pide el reporte para ver qué partes coinciden y con qué fuentes.',
      'Reescribe esas partes con tus palabras y cita la fuente original; si copias una frase textual, ponla entre comillas.',
      'Revisa que todas las citas del texto estén en las referencias y al revés.',
      'Las partes que siempre coinciden (definiciones oficiales, la misión de la empresa) se pueden resumir y citar en lugar de copiarlas completas.',
    ],
    facultades: {
      electrica: { texto: 'La similitud no debe superar el 21 %.', paso: 'informe-final' },
      mecanica: { texto: 'La similitud no debe superar el 21 % para que se apruebe la sustentación.', paso: 'solicitud-sustentacion' },
    },
  },
  {
    id: 'correcciones',
    titulo: 'Después de la sustentación me pidieron correcciones',
    senal: 'El tribunal aprobó con observaciones o te pidió cambios antes de la entrega final.',
    consejos: [
      'Es normal: casi todos los trabajos tienen correcciones después de la sustentación.',
      'Anota cada observación durante la sustentación o pide que te las envíen por escrito.',
      'Corrígelas con tu asesor y pregunta en qué plazo y en qué formato debes entregar la versión final.',
    ],
  },
  {
    id: 'personal',
    titulo: 'Tengo un problema de salud o personal',
    senal: 'Algo fuera de la práctica te impide cumplir con el horario o las entregas.',
    consejos: [
      'Avisa pronto a tu supervisor y a tu asesor: es más fácil buscar una solución antes de que se acumulen las faltas.',
      'Guarda los comprobantes (certificados médicos, constancias) y entrégalos donde corresponda.',
      'Pregunta en la Secretaría Académica qué opciones da tu facultad en tu situación.',
    ],
  },
];
