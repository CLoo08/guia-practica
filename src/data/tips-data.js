// Temas de la página de Tips. Cada tema tiene una idea principal y consejos
// concretos. `icono` es el nombre de un ícono definido en TipsPagina.astro.
export const temas = [
  {
    id: 'redaccion',
    titulo: 'Redacción y estilo',
    icono: 'pluma',
    idea: 'Escribe para que el jurado te entienda a la primera lectura.',
    consejos: [
      'Usa la forma impersonal o la tercera persona: «se analizó», «este informe describe».',
      'Una idea por párrafo: la oración principal al inicio y después el detalle.',
      'Define cada sigla la primera vez que aparece, por ejemplo: Sistema de Gestión de Inventario (SGI).',
      'Cambia los adjetivos vagos («muy bueno», «un montón») por datos y resultados medibles.',
      'Lee el texto en voz alta antes de entregarlo: así aparecen los errores que el corrector no detecta.',
    ],
    ejemplo: {
      antes: 'En la empresa hicimos un sistema que funcionaba súper bien y ayudó un montón.',
      despues: 'Se desarrolló un sistema de inventario que redujo de cinco a dos días el tiempo de registro de productos.',
    },
  },
  {
    id: 'asesor',
    titulo: 'Tu asesor',
    icono: 'asesor',
    idea: 'Tu asesor orienta; las decisiones y el trabajo son tuyos.',
    consejos: [
      'Acuerda desde el inicio cada cuánto se reunirán y por qué medio.',
      'Llega a cada reunión con un avance concreto y tus preguntas por escrito.',
      'Después de cada reunión, envía un correo con los acuerdos y las fechas.',
      'Entrega los borradores con tiempo suficiente para que pueda revisarlos.',
    ],
  },
  {
    id: 'tiempo',
    titulo: 'Organización del tiempo',
    icono: 'calendario',
    idea: 'Un cronograma con fechas reales rinde más que la motivación.',
    consejos: [
      'Parte de la fecha de entrega y planifica hacia atrás.',
      'Divide el informe en entregas pequeñas: una sección por semana.',
      'Escribe mientras haces la práctica: anota cada día tareas, resultados y fechas.',
      'Reserva al menos dos semanas al final para revisiones.',
    ],
  },
  {
    id: 'investigacion',
    titulo: 'Investigación y fuentes',
    icono: 'lupa',
    idea: 'Cada afirmación importante necesita una fuente que la respalde.',
    consejos: [
      'Busca en Google Académico, SciELO, Redalyc y en las bases de datos de la biblioteca de la UTP.',
      'Prefiere artículos, libros y documentos oficiales; no cites blogs ni Wikipedia.',
      'Guarda cada referencia en el momento con un gestor como Zotero o Mendeley.',
      'Contrasta al menos dos fuentes antes de dar un dato por cierto.',
    ],
    enlaces: [
      { texto: 'Google Académico', href: 'https://scholar.google.com/' },
      { texto: 'SciELO', href: 'https://scielo.org/es/' },
      { texto: 'Redalyc', href: 'https://www.redalyc.org/' },
      { texto: 'Zotero', href: 'https://www.zotero.org/' },
    ],
  },
  {
    id: 'formato',
    titulo: 'Formato del documento',
    icono: 'documento',
    idea: 'El formato lo define tu facultad: consúltalo antes de escribir.',
    consejos: [
      'Pide la guía de formato vigente de tu facultad y aplícala desde la primera página.',
      'Usa el estilo de citas que te indiquen (APA 7 o IEEE) y no los mezcles.',
      'Numera las tablas y figuras, y ponles título y fuente.',
      'Usa los estilos de título del procesador de texto para generar el índice automáticamente.',
    ],
  },
  {
    id: 'sustentacion',
    titulo: 'Sustentación',
    icono: 'presentacion',
    idea: 'Presenta lo que lograste, no todo lo que escribiste.',
    consejos: [
      'Una idea por diapositiva y poco texto: el detalle ya está en el informe.',
      'Ensaya con cronómetro hasta ajustarte al tiempo asignado.',
      'Prepara respuestas para las preguntas probables: alcance, limitaciones y resultados.',
      'Lleva la presentación en una memoria USB y en la nube.',
    ],
  },
];
