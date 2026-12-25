// Lo que cambia por facultad en el informe final y en la sustentación de la
// práctica profesional, según la documentación oficial de cada una. Lo usan las
// páginas Informe final y Presentación. `null` significa que la facultad no lo
// publica en los documentos revisados (diciembre de 2026).

/**
 * @typedef {object} DatosFacultad
 * @property {string[] | null} estructura Partes del informe, en orden.
 * @property {string[]} notas Otras reglas del informe (formato, plazos, antiplagio).
 * @property {{ href: string, nombre: string } | null} plantilla Plantilla oficial del informe.
 * @property {string | null} resumen Regla propia para el resumen.
 * @property {string[] | null} criteriosInforme Qué evalúa el tribunal en el informe escrito.
 * @property {[string, number][] | null} nota Composición de la nota final: [parte, porcentaje].
 * @property {string | null} notaMinima
 * @property {string | null} duracion Duración de la exposición y las preguntas.
 * @property {string[] | null} criteriosOral Qué evalúa el tribunal en la exposición.
 * @property {string[] | null} virtual Reglas de la sustentación virtual.
 * @property {{ texto: string, href: string }[]} fuentes Documentos de donde sale.
 */

/** @type {Record<string, DatosFacultad>} */
export const porFacultad = {
  sistemas: {
    estructura: null,
    notas: [
      'El instructivo de la facultad pide que el informe detalle la introducción, los trabajos realizados (estudios, análisis, diagramas, programas, pruebas, diseños y documentación) y los cursos de la carrera que más aplicaste.',
      'El informe debe tener la aprobación de tu supervisor en la empresa.',
      'Entrégalo para la revisión del tribunal a más tardar seis meses después de terminar la práctica.',
    ],
    plantilla: null,
    resumen: null,
    criteriosInforme: [
      'Antecedentes: la empresa, la descripción del proyecto, los objetivos y la descripción del puesto (0–5).',
      'Descripción de las actividades realizadas y tu grado de participación (0–10).',
      'Aplicación de conocimientos: cursos de la carrera aplicados y resultados obtenidos (0–10).',
      'Conclusiones y recomendaciones (0–5).',
      'Formato: redacción, ortografía, diseño, gráficos y tablas (0–5).',
    ],
    nota: [['Evaluaciones mensuales', 35], ['Informe escrito', 35], ['Sustentación', 30]],
    notaMinima: 'C',
    duracion: 'Exposición de 30 a 45 minutos, seguida de las preguntas del tribunal (Reglamento de Trabajo de Graduación de la FISC, art. 65).',
    criteriosOral: ['Dominio del tema (0–10)', 'Material audiovisual (0–5)', 'Preguntas y respuestas (0–10)', 'Expresión oral (0–5)'],
    virtual: null,
    fuentes: [
      { texto: 'Instructivo de trabajo de graduación de la FISC', href: 'https://fisc.utp.ac.pa/sites/fisc.utp.ac.pa/files/pdf/Instructivo%20Completo%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf' },
    ],
  },

  cienciasytecnologia: {
    estructura: [
      'Páginas preliminares: universidad, facultad, departamento, carrera, nombre del informe, estudiante, asesor, lugar y fecha.',
      'Página de agradecimientos.',
      'Índice.',
      'Introducción.',
      'Objetivos generales y específicos.',
      'Cuerpo del trabajo (se recomienda incluir antecedentes y teoría que sustenten las conclusiones).',
      'Resultados y recomendaciones.',
      'Anexos: la propuesta aprobada y un informe del asesor.',
    ],
    notas: [
      'Entrega el informe con el formulario CyT 4-4, en tres ejemplares sin empastar, a más tardar 45 días calendario después de terminar la práctica.',
      'Formato: tamaño carta, letra de 12 puntos (Times New Roman, Arial, Arial Narrow o Courier New) a doble espacio, margen izquierdo de 1.5" y los demás de 1", con el número de página en el centro del margen inferior.',
      'Después de la sustentación, el original se entrega en papel bond con al menos 25 % de algodón, empastado en naranja con letras doradas y con una copia en PDF en CD, junto con una copia simple.',
    ],
    plantilla: null,
    resumen: null,
    criteriosInforme: [
      'Redacción, forma, ortografía y consistencia.',
      'Bibliografía: actualización y calidad.',
      'Aplicación de conocimientos de la carrera.',
      'Desarrollo del tema.',
      'Presentación del trabajo.',
    ],
    nota: [['Evaluaciones mensuales de la empresa', 35], ['Informe escrito', 35], ['Sustentación', 30]],
    notaMinima: null,
    duracion: null,
    criteriosOral: ['Exposición', 'Dominio del tema', 'Preguntas y respuestas'],
    virtual: null,
    fuentes: [
      { texto: 'Formularios de trabajo de graduación (CyT 4-4 y CyT 4-6)', href: '/documentos/cienciasytecnologia/formularios-trabajo-graduacion-cyt.pdf' },
    ],
  },

  civil: {
    estructura: [
      'Carátula.',
      'Resumen: ficha con los datos de la práctica y la descripción de la empresa.',
      'Dedicatoria y agradecimientos.',
      'Índice general, índice de figuras e índice de tablas.',
      'Introducción, con un párrafo por capítulo.',
      'Capítulo 1: Objetivos y descripción general de la práctica.',
      'Capítulo 2: Funciones desempeñadas.',
      'Capítulo 3: Programación de actividades.',
      'Conclusión de lo aprendido.',
      'Recomendaciones.',
      'Referencias bibliográficas.',
      'Anexos.',
    ],
    notas: [
      'Formato: tamaño carta, Times New Roman 12, interlineado 1.5, margen izquierdo de 1.5" y los demás de 1".',
    ],
    plantilla: { href: '/documentos/civil/plantilla-informe-practica.docx', nombre: 'PLANTILLA INFORME DE PRÁCTICA PROFESIONAL FIC 2024.docx' },
    resumen: 'El resumen es una ficha con el título de la práctica, la empresa, el asesor, el supervisor, las fechas, el proyecto, tus funciones y tu horario, más una descripción de la empresa de máximo 250 palabras.',
    criteriosInforme: [
      'Estructura organizacional del trabajo (0–5).',
      'Contenido y cumplimiento de las actividades propuestas para la práctica (0–10).',
      'Uso adecuado de citas y referencias (0–5).',
      'Redacción: ortografía, orden, claridad y coherencia (0–5).',
      'Uso apropiado de gráficos, figuras y diagramas (0–5).',
    ],
    nota: [['Evaluaciones del supervisor (FIC-PP-01)', 40], ['Informe escrito (FIC-PP-02)', 30], ['Exposición oral (FIC-PP-03)', 30]],
    notaMinima: 'C',
    duracion: 'Exposición de 45 a 60 minutos aproximadamente, seguida de las preguntas del tribunal (Reglamento de Trabajo de Graduación de la FIC 2022, art. 30).',
    criteriosOral: [
      'Dominio del tema (0–5)',
      'Contenido (0–10)',
      'Uso de recursos visuales (0–5)',
      'Habilidad para responder preguntas (0–5)',
      'Uso adecuado del tiempo (0–5)',
    ],
    virtual: null,
    fuentes: [
      { texto: 'Reglamento de Trabajo de Graduación de la FIC (2022)', href: 'https://fic.utp.ac.pa/sites/fic.utp.ac.pa/files/documentos/2022/pdf/nuevo_reglamento_de_trabajos_de_graduacion_2022.pdf' },
    ],
  },

  electrica: {
    estructura: [
      'Hoja de presentación.',
      'Resumen y abstract.',
      'Agradecimiento (opcional).',
      'Índice general, lista de tablas y figuras, y lista de siglas y símbolos.',
      'Capítulo 1: Introducción. Incluye la empresa, una descripción general de los proyectos, los antecedentes, los objetivos, las limitaciones, la justificación y el cronograma de actividades realizadas.',
      'Proyectos y actividades de la práctica, incluidas las que no estaban en el plan original.',
      'Conclusiones y recomendaciones, con el nivel de cumplimiento de los objetivos y el impacto de tus aportes en la empresa.',
      'Referencias.',
      'Anexos.',
    ],
    notas: [
      'Es un resumen ejecutivo: no debe ser extenso ni llenarse de teoría.',
      'Formato: tamaño carta, Times New Roman 12 (títulos de capítulo en 20 y de sección en 14), interlineado 1.15, márgenes de 1" y el izquierdo de 1.2". Cada capítulo empieza en una página nueva.',
      'El informe pasa por un programa antiplagio: la similitud no debe superar el 21 %.',
    ],
    plantilla: null,
    resumen: 'El resumen tiene unas 350 palabras y destaca los objetivos logrados, los aportes y su importancia. Lleva arriba a la derecha un recuadro con tus datos, el título al que optas, la empresa, el área técnica, tu asesor y tu supervisor. El abstract es su traducción al inglés.',
    criteriosInforme: null,
    nota: [['Evaluaciones mensuales', 35], ['Informe final', 35], ['Presentación oral', 30]],
    notaMinima: null,
    duracion: null,
    criteriosOral: null,
    virtual: [
      'Se hace por Microsoft Teams y tu asesor administra la reunión.',
      'La sesión se graba de principio a fin.',
      'Puedes invitar hasta diez personas: envía sus correos a tu asesor con anticipación.',
      'Para deliberar, el tribunal sale de la reunión; al volver, el asesor anuncia la nota en voz alta y por el chat.',
      'La sustentación se programa al menos 15 días hábiles después de entregar el informe.',
    ],
    fuentes: [
      { texto: 'Guía para la práctica profesional de la FIE (2021)', href: 'https://fie.utp.ac.pa/sites/fie.utp.ac.pa/files/documentos/2021/pdf/guia-practica-profesional-ver-03-2021.pdf' },
      { texto: 'Lineamientos para la sustentación digital (FIE, 2020)', href: 'https://fie.utp.ac.pa/formularios-documentos-y-otros' },
    ],
  },

  industrial: {
    estructura: [
      'Página de presentación.',
      'Agradecimiento y dedicatoria.',
      'Índice general e índice de tablas e ilustraciones.',
      'Abreviaturas, y términos y definiciones (si hacen falta).',
      'Introducción de 2 a 3 páginas, en tiempo pasado, a partir de la del anteproyecto.',
      'Capítulo 1: Antecedentes de la empresa.',
      'Capítulo 2: Metodología.',
      'Capítulo 3: Interpretación de resultados (el nombre puede variar según el trabajo).',
      'Conclusiones.',
      'Recomendaciones.',
      'Bibliografía (APA o IEEE).',
      'Apéndices y anexos, con la certificación de revisión de español y copia del título y la cédula del profesor que la firma.',
    ],
    notas: [
      'Formato: tamaño carta, letra de 12 puntos a doble espacio, márgenes de 1½" a la izquierda y arriba y de 1" a la derecha y abajo.',
    ],
    plantilla: null,
    resumen: null,
    criteriosInforme: null,
    nota: null,
    notaMinima: null,
    duracion: 'Exposición de hasta una hora y, después, preguntas de cada miembro del tribunal por hasta una hora más.',
    criteriosOral: null,
    virtual: null,
    fuentes: [
      { texto: 'Guía para realizar el trabajo de graduación de la FII (2026)', href: 'https://fii.utp.ac.pa/sites/fii.utp.ac.pa/files/documentos/2026/pdf/guia_para_realizar_trabajo_de_graduacion.pdf' },
    ],
  },

  mecanica: {
    estructura: null,
    notas: [
      'La facultad no publica una estructura de capítulos para el informe de práctica: acuérdala con tu asesor.',
      'Formato: referencias en APA 7, Arial o Times New Roman 12, márgenes de 1½" arriba y a la izquierda y de 1" a la derecha y abajo, y empastado con portada color vino.',
      'El informe pasa por un programa antiplagio: la similitud no debe superar el 21 %.',
    ],
    plantilla: null,
    resumen: null,
    criteriosInforme: null,
    nota: null,
    notaMinima: null,
    duracion: null,
    criteriosOral: null,
    virtual: null,
    fuentes: [
      { texto: 'Procedimiento de práctica profesional de la FIM (2022)', href: 'https://fim.utp.ac.pa/sites/fim.utp.ac.pa/files/documentos/2022/pdf/pdf-fim-procedimientos-practica-profesional.pdf' },
    ],
  },
};
