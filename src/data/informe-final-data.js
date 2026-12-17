// Contenido de la página del Informe final, compartido por todas las facultades.
// Sale de un informe real de práctica profesional (Licenciatura en Desarrollo
// de Software, FISC) y de lo que pidieron el asesor y el tribunal.

// Secciones de la página (para el índice lateral).
export const secciones = [
  { id: 'que-es', titulo: 'Qué es el informe final' },
  { id: 'del-anteproyecto-al-informe', titulo: 'Del anteproyecto al informe' },
  { id: 'estructura', titulo: 'Estructura del informe' },
  { id: 'paginas-preliminares', titulo: 'Páginas preliminares' },
  { id: 'introduccion-resumen', titulo: 'Introducción, resumen y abstract' },
  { id: 'antecedentes', titulo: 'Antecedentes de la empresa' },
  { id: 'descripcion-proyecto', titulo: 'Descripción del proyecto' },
  { id: 'actividades', titulo: 'Actividades realizadas' },
  { id: 'cursos-aplicados', titulo: 'Cursos de la carrera aplicados' },
  { id: 'conclusiones-recomendaciones', titulo: 'Conclusiones y recomendaciones' },
  { id: 'referencias-anexos', titulo: 'Referencias y anexos' },
  { id: 'evaluacion', titulo: 'Cómo se evalúa el informe' },
  { id: 'evidencias', titulo: 'Evidencias durante la práctica' },
  { id: 'revision-entrega', titulo: 'Revisión y entrega' },
  { id: 'errores-comunes', titulo: 'Errores comunes' },
];

// Cómo pasa cada parte del anteproyecto (o de la propuesta) al informe, por
// facultad: [parte del anteproyecto, qué pasa con ella en el informe].
export const delAnteproyecto = {
  sistemas: [
    ['Introducción (situación actual y propuesta)', 'Se convierte en la descripción del proyecto: situación actual, problemática y justificación, ahora en pasado.'],
    ['Objetivo general y específicos', 'Se mantienen iguales. Si alguno cambió durante la práctica, acuérdalo con tu asesor antes de modificarlo.'],
    ['Plan de contenido', 'Es el punto de partida del índice: cada capítulo del plan se llena con lo que hiciste.'],
    ['Cronograma de actividades', 'Se actualiza con lo que realmente pasó: actividades nuevas, retrasos y fechas reales.'],
    ['Herramientas de hardware y software', 'Se amplía: describe cada herramienta, para qué la usaste y cita la fuente de su definición.'],
    ['Referencias', 'Se conservan y se agregan las nuevas. Todas en el mismo formato (por lo general, APA 7).'],
  ],
  electrica: [
    ['Introducción, empresa, antecedentes, justificación y limitaciones', 'Se reúnen en el Capítulo 1 (Introducción) del informe, ahora en pasado.'],
    ['Objetivos y tabla de aportes', 'Se mantienen. En las conclusiones indicas cuánto se cumplió cada objetivo y qué aportaste.'],
    ['Descripción de las actividades', 'Pasa a «Proyectos y actividades», con lo que realmente hiciste, incluidas las actividades que no estaban en el plan.'],
    ['Cronograma', 'Va en el Capítulo 1 como cronograma de las actividades realizadas.'],
    ['Referencias', 'Se conservan y se agregan las nuevas, en el mismo formato numérico.'],
  ],
  industrial: [
    ['Introducción', 'Es la base de la introducción del informe (de 2 a 3 páginas), ahora en pasado.'],
    ['Antecedentes de la empresa', 'Es la base del Capítulo 1.'],
    ['Metodología', 'Pasa al Capítulo 2 como el procedimiento que realmente seguiste.'],
    ['Objetivos', 'Se mantienen: el Capítulo 3 (interpretación de resultados) y las conclusiones responden a ellos.'],
    ['Bibliografía', 'Se conserva y se agregan las nuevas fuentes, en APA o IEEE.'],
  ],
  mecanica: [
    ['Estructura capitular', 'Es el punto de partida del índice: cada capítulo se llena con lo que hiciste.'],
    ['Descripción de la empresa y de la práctica', 'Se reescriben en pasado, con lo que realmente hiciste.'],
    ['Objetivos', 'Se mantienen. Si alguno cambió durante la práctica, acuérdalo con tu asesor.'],
    ['Cronograma', 'Se actualiza con lo que realmente pasó: actividades nuevas, retrasos y fechas reales.'],
    ['Referencias', 'Se conservan y se agregan las nuevas, en APA 7.'],
  ],
  cienciasytecnologia: [
    ['Objetivos generales y específicos', 'Se mantienen: el informe también los lleva, después de la introducción.'],
    ['Justificación, empresa y actividades', 'Son la base del cuerpo del trabajo, ahora en pasado.'],
    ['La propuesta completa', 'La propuesta aprobada va en los anexos del informe.'],
  ],
  civil: [
    ['Descripción de la práctica (en la solicitud)', 'Es la base de los capítulos 1 (Objetivos y descripción general) y 2 (Funciones desempeñadas).'],
    ['Datos generales de la empresa', 'Son la base de la descripción de la empresa del resumen (máximo 250 palabras).'],
  ],
};

// Partes del informe, en orden. `seccion` enlaza a su explicación en la página.
export const partes = [
  { titulo: 'Portada', detalle: 'Universidad, facultad, departamento, título, integrante, asesor y año.', seccion: 'paginas-preliminares' },
  { titulo: 'Página de presentación', detalle: 'Repite los datos e indica «Trabajo de graduación para optar al título de…».', seccion: 'paginas-preliminares' },
  { titulo: 'Dedicatoria y agradecimiento', detalle: 'Opcionales en algunas facultades.', seccion: 'paginas-preliminares' },
  { titulo: 'Índice general, índice de tablas e índice de figuras', seccion: 'paginas-preliminares' },
  { titulo: 'Introducción', seccion: 'introduccion-resumen' },
  { titulo: 'Resumen y abstract', seccion: 'introduccion-resumen' },
  { titulo: 'Glosario o lista de siglas', detalle: 'Si tu proyecto usa términos propios.', seccion: 'paginas-preliminares' },
  { titulo: 'Capítulo I: Antecedentes de la empresa', seccion: 'antecedentes' },
  { titulo: 'Capítulo II: Descripción del proyecto', seccion: 'descripcion-proyecto' },
  { titulo: 'Capítulos III en adelante: actividades realizadas', detalle: 'Un capítulo por fase del proyecto.', seccion: 'actividades' },
  { titulo: 'Cursos de la carrera aplicados', seccion: 'cursos-aplicados' },
  { titulo: 'Conclusiones', seccion: 'conclusiones-recomendaciones' },
  { titulo: 'Recomendaciones', seccion: 'conclusiones-recomendaciones' },
  { titulo: 'Referencias bibliográficas', seccion: 'referencias-anexos' },
  { titulo: 'Anexos', seccion: 'referencias-anexos' },
];

// Partes del resumen, en orden.
export const resumen = [
  ['Dónde y cuánto tiempo', 'la empresa, el departamento y la duración de la práctica.'],
  ['El problema', 'qué situación o sistema había que crear, mejorar o reemplazar, y por qué.'],
  ['Cómo se abordó', 'la metodología y las herramientas o tecnologías principales.'],
  ['Los logros', 'los resultados concretos, de preferencia medibles.'],
  ['Los desafíos', 'lo que costó más y cómo se superó.'],
];

// Antecedentes de la empresa.
export const antecedentes = [
  ['Reseña histórica', 'breve: los hitos que explican qué es la empresa hoy.'],
  ['Misión, visión y valores', 'copiados de la fuente oficial y citados.'],
  ['Objetivos', 'de la empresa o del departamento donde hiciste la práctica.'],
  ['Organigrama', 'como figura, señalando el departamento donde trabajaste.'],
  ['Descripción del puesto de trabajo', 'fechas de inicio y fin, tu rol, tus funciones y con quién trabajaste.'],
];

// Descripción del proyecto.
export const descripcionProyecto = [
  ['Situación actual', 'cómo funcionaba el sistema o proceso antes de tu proyecto.'],
  ['Objetivos', 'el general y los específicos del anteproyecto.'],
  ['Descripción de la problemática', 'los problemas concretos que encontraste y a quién afectaban.'],
  ['Justificación', 'por qué valía la pena resolverlos y quién se beneficia.'],
  ['Metodología de trabajo', 'por ejemplo, Kanban o Scrum, y cómo organizaste las tareas.'],
  ['Técnicas de investigación', 'encuestas, entrevistas, cuestionarios o revisión de documentos.'],
  ['Herramientas de hardware y software', 'cada una con su definición citada y para qué la usaste.'],
  ['Cronograma de actividades', 'actualizado con lo que realmente pasó.'],
];

// Cursos aplicados: [curso, cómo se aplicó]. Ejemplo de Desarrollo de Software.
export const cursosEjemplo = [
  ['Desarrollo de Software IV', 'Fundamentos de HTML y CSS para maquetar las pantallas.'],
  ['Desarrollo de Software VIII', 'Arquitectura Modelo-Vista-Controlador (MVC) y manejo de Visual Studio.'],
  ['Base de Datos', 'Diseño, consulta y relación de tablas; procedimientos almacenados.'],
  ['Metodología de la Investigación', 'Diseño, aplicación y análisis de la encuesta a los usuarios.'],
];

// Criterios del formulario de evaluación mensual (FISC).
export const criteriosEvaluacion = [
  ['Iniciativa y creatividad', 'cumplir lo asignado y proponer actividades que aporten al proyecto.'],
  ['Responsabilidad', 'cumplir el horario y entregar a tiempo.'],
  ['Comunicación', 'expresarte con claridad, de forma oral y escrita, y plantear tus dudas.'],
  ['Trabajo en equipo', 'integrarte al equipo, buscar consenso y aplicar las recomendaciones de tu supervisor.'],
  ['Calidad del trabajo', 'resolver bien lo asignado, con orden y comportamiento ético.'],
];

// Errores comunes y cómo evitarlos: [error, solución].
export const errores = [
  ['Faltas de ortografía en los títulos', 'Un error en un título se repite en el índice y salta a la vista del tribunal. Revisa los títulos uno por uno, sobre todo palabras como «abstract», «glosario» o «bibliográficas».'],
  ['Mezclar la primera persona con la forma impersonal', 'Si escribes «se desarrolló», no cambies a «implementé» en el siguiente párrafo. Elige un estilo y mantenlo en todo el documento.'],
  ['Un índice que no coincide con las páginas', 'Genera el índice con los estilos de título y actualízalo justo antes de exportar a PDF.'],
  ['Figuras y tablas sin número, título ni fuente', 'Usa «Insertar título» del procesador de texto: así se numeran solas y puedes generar sus índices.'],
  ['Un abstract traducido palabra por palabra', 'Los nombres propios de tu proyecto no se traducen. Pide a alguien que domine el inglés que lo revise.'],
  ['Perder cambios entre versiones', 'Trabaja sobre un solo archivo principal, guarda copias con fecha y respáldalo en la nube y en tu computadora. Confirma que la nube terminó de sincronizar antes de cerrar.'],
  ['Llenar el informe de teoría', 'El informe cuenta lo que hiciste. La teoría va solo cuando explica una decisión, y siempre citada.'],
];
