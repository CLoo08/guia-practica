// Contenido de la página «Consigue tu práctica»: currículum, carta de
// presentación y entrevista. Es igual para todas las facultades.

export const secciones = [
  { id: 'cv', titulo: 'Tu currículum' },
  { id: 'proyectos', titulo: 'Sin experiencia: tus proyectos cuentan' },
  { id: 'carta', titulo: 'La carta de presentación' },
  { id: 'correo', titulo: 'El correo con el que lo envías' },
  { id: 'antes-entrevista', titulo: 'Antes de la entrevista' },
  { id: 'preguntas', titulo: 'Preguntas frecuentes en la entrevista' },
  { id: 'explicar-practica', titulo: 'Explica qué pide la universidad' },
  { id: 'despues', titulo: 'Después de la entrevista' },
];

/** Partes del currículum, en orden. */
export const partesCv = [
  ['Datos de contacto', 'Nombre, teléfono, correo (el de la UTP o uno con tu nombre) y, si los tienes, LinkedIn, GitHub o un portafolio.'],
  ['Perfil', 'Dos o tres líneas: qué estudias, qué sabes hacer y qué tipo de práctica buscas. Cámbialo según la empresa.'],
  ['Educación', 'Carrera, Universidad Tecnológica de Panamá, año que cursas y fecha estimada de graduación. El índice, solo si te favorece.'],
  ['Proyectos', 'Dos a cuatro proyectos de clase o personales, con lo que hiciste y el resultado (ver la sección siguiente).'],
  ['Experiencia', 'Trabajos, voluntariados, monitorías o ayudantías. También cuentan si no son de tu carrera: muestran responsabilidad.'],
  ['Habilidades', 'Concretas y comprobables: programas, lenguajes, equipos o normas que sabes usar. Evita «trabajo en equipo» suelto.'],
  ['Idiomas y certificaciones', 'Con el nivel real (por ejemplo, inglés intermedio, B1). Agrega cursos y certificados relacionados con la plaza.'],
];

export const reglasCv = [
  'Una página. Si no cabe, recorta lo menos relacionado con la plaza.',
  'Envíalo en PDF, con un nombre claro: «CV-Nombre-Apellido.pdf».',
  'Verbos en pasado y resultados: «diseñé», «automaticé», «reduje».',
  'Revisa la ortografía y pide a alguien que lo lea antes de enviarlo.',
  'No hace falta poner estado civil, religión ni datos que no tienen que ver con el trabajo.',
];

/** Preguntas típicas de una entrevista de práctica y cómo prepararlas. */
export const preguntasEntrevista = [
  {
    pregunta: 'Háblame de ti.',
    consejo: 'Un minuto: qué estudias, qué te gusta de tu carrera, un proyecto que te represente y por qué te interesa esta plaza. No repitas el currículum completo.',
  },
  {
    pregunta: '¿Por qué quieres hacer la práctica aquí?',
    consejo: 'Muestra que investigaste: menciona algo concreto de la empresa (un proyecto, un producto, su sector) y cómo se relaciona con lo que estudias.',
  },
  {
    pregunta: 'Cuéntame de un proyecto del que estés orgulloso.',
    consejo: 'Usa el método STAR: la situación, la tarea que te tocaba, lo que hiciste tú (no el grupo) y el resultado.',
  },
  {
    pregunta: 'Cuéntame de una vez que algo salió mal.',
    consejo: 'Elige un caso real y pequeño. Lo importante es qué hiciste para resolverlo y qué aprendiste.',
  },
  {
    pregunta: '¿Cuáles son tus fortalezas y tus debilidades?',
    consejo: 'Una fortaleza con un ejemplo que la pruebe. Una debilidad real que ya estés trabajando, sin disfrazar una virtud («soy muy perfeccionista»).',
  },
  {
    pregunta: '¿Qué disponibilidad tienes?',
    consejo: 'Ten clara la duración y el horario que pide tu facultad para la práctica y si todavía tienes clases. Dilo con honestidad desde el principio.',
  },
];

/** Preguntas que el estudiante puede hacer al final. */
export const preguntasParaHacer = [
  '¿En qué proyecto trabajaría y con qué equipo?',
  '¿Quién sería mi supervisor?',
  '¿Cómo es un día normal en el puesto?',
  '¿Qué herramientas o tecnologías usan?',
  '¿Cómo sabré si estoy haciendo un buen trabajo?',
];
