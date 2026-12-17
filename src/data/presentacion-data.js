// Contenido de la página de Presentación (sustentación), compartido por todas
// las facultades. La parte de oratoria sale de clases y asesorías de oratoria
// tomadas para preparar una sustentación real.

// Secciones de la página (para el índice lateral): primero la sustentación y,
// desde «hablar», cómo expresarse, que sirve para todas las facultades.
export const secciones = [
  { id: 'como-es', titulo: 'Cómo es la sustentación' },
  { id: 'estructura', titulo: 'Estructura de la presentación' },
  { id: 'diapositivas', titulo: 'Diseño de las diapositivas' },
  { id: 'guion', titulo: 'Escribe tu guion' },
  { id: 'ensayo', titulo: 'Cómo ensayar' },
  { id: 'preguntas', titulo: 'Preguntas del tribunal' },
  { id: 'hablar', titulo: 'Cómo hablar en tu presentación' },
  { id: 'voz', titulo: 'Voz, ritmo y pausas' },
  { id: 'no-verbal', titulo: 'Lenguaje no verbal' },
  { id: 'mensaje', titulo: 'Estructura del mensaje' },
  { id: 'palabras', titulo: 'Palabras y muletillas' },
  { id: 'responder', titulo: 'Responder sin quedarte en blanco' },
  { id: 'virtual', titulo: 'Si la sustentación es virtual' },
  { id: 'ejercicios', titulo: 'Ejercicios para practicar' },
  { id: 'dia', titulo: 'El día de la sustentación' },
];

// Bloques de la presentación con su tiempo aproximado (para 30 a 45 minutos).
export const bloques = [
  { titulo: 'Portada y saludo', tiempo: '1–2 min', detalle: 'Título del trabajo, tu nombre, tu asesor y el título al que optas.' },
  { titulo: 'Tabla de contenido', tiempo: '30 s', detalle: 'Los bloques de la presentación, para que el tribunal sepa por dónde vas.' },
  { titulo: 'Introducción', tiempo: '2–3 min', detalle: 'Dónde hiciste la práctica y qué reto enfrentaste. Buen momento para contar una historia.' },
  { titulo: 'Descripción del proyecto', tiempo: '5 min', detalle: 'Situación anterior, problemas, objetivo general y objetivos específicos.' },
  { titulo: 'Puesto de trabajo y metodología', tiempo: '4–5 min', detalle: 'Fechas, tu rol, tus funciones, la metodología y las herramientas.' },
  { titulo: 'Actividades realizadas', tiempo: '10–12 min', detalle: 'Las fases del proyecto: qué hiciste en cada una y por qué.' },
  { titulo: 'Resultados obtenidos', tiempo: '8–10 min', detalle: 'Lo que construiste o lograste, con imágenes reales y datos.' },
  { titulo: 'Cursos de la carrera aplicados', tiempo: '2–3 min', detalle: 'Los cursos, en general, y dónde los aplicaste.' },
  { titulo: 'Conclusiones y recomendaciones', tiempo: '3–4 min', detalle: 'Qué lograste frente a tus objetivos y qué recomiendas.' },
  { titulo: 'Agradecimiento y preguntas', tiempo: '—', detalle: 'Una diapositiva final sencilla mientras respondes.' },
];

// Preguntas que suele hacer el tribunal.
export const preguntas = [
  '¿Por qué elegiste ese diseño, esa arquitectura o esa metodología?',
  '¿Quiénes usan el resultado de tu proyecto y qué puede hacer cada tipo de usuario?',
  '¿Se redujo algún tiempo o mejoró algún indicador? ¿Cómo lo mediste?',
  '¿Qué fue lo más difícil y cómo lo resolviste?',
  '¿Qué tuviste que aprender por tu cuenta?',
  '¿Qué mejorarías en la enseñanza de la carrera, a partir de tu experiencia?',
  '¿Cómo garantizaste la seguridad o la calidad de lo que hiciste?',
  '¿Qué limitaciones tiene tu proyecto y qué harías distinto?',
];

// Palabras de relleno o expresiones que conviene cambiar: [evitar, en su lugar].
export const cambiosPalabras = [
  ['«Este…», «eh…», «o sea», «¿verdad?»', 'Una pausa en silencio.'],
  ['«Considero que…» en cada respuesta', '«Desde mi experiencia…», «Los resultados muestran…», «En el proyecto se comprobó…».'],
  ['«Una forma mucho más fácil»', '«Una forma más sencilla», «una solución más práctica», «un procedimiento simplificado».'],
  ['«Importante y relevante» (dos sinónimos seguidos)', 'Una sola palabra, y sigue con la explicación.'],
  ['«Y… y… y…» para unir ideas', 'Conectores: «asimismo», «adicionalmente», «por otro lado», «en consecuencia».'],
];

// Vocabulario para explicar gráficos y estadísticas.
export const vocabularioDatos = [
  'La información recolectada muestra que…',
  'Según los datos obtenidos, se puede observar que…',
  'Los encuestados mencionan que…',
  'Un porcentaje significativamente mayor…',
  'Respectivamente',
  'Es un dato que no se puede desestimar.',
];

// Ejercicios para practicar: [nombre, cómo hacerlo].
export const ejercicios = [
  ['Grábate y transcribe', 'Grábate explicando la presentación, pasa el audio a texto (puedes usar una IA) y revisa qué palabras repites y dónde te enredas.'],
  ['Lee con distintas emociones', 'Lee el mismo párrafo con voz neutra o robótica, triste, exagerada y normal. Entrena la entonación y te ayuda a no sonar monótono.'],
  ['Habla en una sola bocanada', 'Respira hondo y di una idea completa antes de volver a tomar aire. Mejora la respiración y la fluidez.'],
  ['Pronuncia con un obstáculo', 'Lee en voz alta con un lápiz o un corcho entre los dientes, y después sin él. Notarás la diferencia en la dicción.'],
  ['Asociaciones libres', 'En menos de un minuto, relaciona dos ideas sin conexión, como «la economía» y «un oso de peluche». Entrena la rapidez para conectar ideas.'],
  ['Inventa historias', 'Cuenta una historia corta inventada con emoción y entonación. Escribir una historia breve cada día también amplía tu vocabulario.'],
  ['Palabras al azar', 'Di en voz alta palabras que no se relacionen entre sí durante 30 segundos, sin detenerte. Combate el bloqueo.'],
  ['Habla con desconocidos', 'Inicia conversaciones cortas y haz preguntas de seguimiento sin cambiar de tema. Practica la confianza fuera del ensayo.'],
];

// Lista para el día de la sustentación.
export const listaDia = [
  'La presentación en una memoria USB, en la nube y también exportada a PDF, por si fallan las fuentes o el programa.',
  'Llega temprano para probar el proyector, el sonido y el control de diapositivas.',
  'Silencia el teléfono y ten un reloj a la vista para controlar el tiempo.',
  'Lleva agua.',
  'Viste cómodo, pero formal.',
  'Ten a mano una copia del informe por si el tribunal te pregunta por una página.',
  'Al terminar las preguntas, el tribunal delibera en privado: todos salen del salón hasta que te llamen.',
  'Anota las correcciones que te pidan: las aplicarás antes de la entrega final.',
];
