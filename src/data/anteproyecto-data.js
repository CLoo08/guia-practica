// Contenido de la página del Anteproyecto, compartido por todas las facultades.

// Secciones de la página (para el índice lateral).
export const secciones = [
  { id: 'estructura-basica', titulo: 'Estructura del anteproyecto' },
  { id: 'introduccion', titulo: 'Cómo redactar la introducción' },
  { id: 'objetivo-general', titulo: 'Cómo redactar el objetivo general' },
  { id: 'ejemplos-objetivo-general', titulo: 'Ejemplos de objetivo general' },
  { id: 'objetivos-especificos', titulo: 'Qué es un objetivo específico' },
  { id: 'ejemplos-objetivos-especificos', titulo: 'Ejemplos de objetivos específicos' },
  { id: 'plan-contenido', titulo: 'Plan de contenido' },
  { id: 'cronograma-actividades', titulo: 'Cronograma de actividades' },
  { id: 'ejemplos-cronogramas', titulo: 'Ejemplo de cronograma' },
  { id: 'herramientas-hardware-software', titulo: 'Herramientas de hardware y software' },
  { id: 'anexos', titulo: 'Anexos' },
];

// Portada: `campo: true` marca los datos que el estudiante debe reemplazar.
export const portada = [
  { texto: 'UNIVERSIDAD TECNOLÓGICA DE PANAMÁ' },
  { texto: 'FACULTAD', campo: true },
  { texto: 'TÍTULO DEL ANTEPROYECTO', campo: true, separado: true },
  { texto: 'ANTEPROYECTO DE TRABAJO DE GRADUACIÓN PRÁCTICA PROFESIONAL' },
  { texto: 'ASESOR', separado: true },
  { texto: 'NOMBRE DEL ASESOR', campo: true },
  { texto: 'INTEGRANTE', separado: true },
  { texto: 'NOMBRE DEL INTEGRANTE', campo: true },
  {
    texto: 'TRABAJO DE GRADUACIÓN PARA OPTAR AL TÍTULO DE NOMBRE DEL TÍTULO (LICENCIATURA O INGENIERÍA EN ...)',
    separado: true,
  },
  { texto: '20XX', campo: true },
];

// Partes del anteproyecto, en orden. `seccion` enlaza a su explicación.
export const partes = [
  { titulo: 'Portada', detalle: 'Con los datos de la muestra.' },
  {
    titulo: 'Índice',
    detalle: 'Cuenta desde la página del índice hasta la última (posiblemente la carta de autorización de la práctica profesional).',
  },
  {
    titulo: 'Introducción',
    detalle: 'Situación actual del sistema o proceso a crear, mejorar o reemplazar, y la nueva propuesta.',
    seccion: 'introduccion',
  },
  { titulo: 'Objetivos', detalle: 'Objetivo general y objetivos específicos.', seccion: 'objetivo-general' },
  { titulo: 'Plan de contenido', seccion: 'plan-contenido' },
  { titulo: 'Referencias y bibliografía', detalle: 'En formato APA.' },
  { titulo: 'Cronograma de actividades', seccion: 'cronograma-actividades' },
  { titulo: 'Herramientas de hardware y software', seccion: 'herramientas-hardware-software' },
  { titulo: 'Anexos', seccion: 'anexos' },
  { titulo: 'Créditos oficiales' },
  { titulo: 'Carta de la empresa' },
  { titulo: 'Carta de autorización' },
];

// Sistemas (FISC): partes según el «Formulario de verificación de entrega de
// documentos» de la facultad.
export const partesSistemas = [
  partes[0],
  {
    titulo: 'Formulario de registro oficial del tema',
    detalle: 'Firmado por ti (o los integrantes) y por el asesor propuesto.',
  },
  ...partes.slice(1).flatMap((parte) => {
    if (parte.titulo === 'Referencias y bibliografía') {
      return [{ ...parte, detalle: 'En formato APA. Mínimo 10 referencias, actualizadas (preferiblemente de los últimos 5 años).' }];
    }
    if (parte.titulo === 'Créditos oficiales') {
      return [
        { titulo: 'Créditos oficiales y formulario de verificación de requisitos', detalle: 'Ambos los emite Secretaría Académica.' },
        {
          titulo: 'Constancia de matrícula y pago del seguro estudiantil',
          detalle: 'Copia de cada integrante. La matrícula del trabajo de graduación debe cubrir el semestre en que desarrollas el proyecto.',
        },
      ];
    }
    return [parte];
  }),
];

// Documentos que van en los anexos al entregar el anteproyecto.
export const anexos = [
  'Créditos oficiales originales.',
  'Carta original de la empresa.',
  'Carta de autorización de la práctica profesional emitida por la facultad.',
];

export const anexosSistemas = [
  'Créditos oficiales originales y formulario de verificación de requisitos para trabajo de graduación (Secretaría Académica).',
  'Copia de la constancia de matrícula del trabajo de graduación y del pago del seguro estudiantil de cada integrante.',
  ...anexos.slice(1),
];

// Partes de la introducción.
export const introduccion = [
  {
    titulo: 'Contexto del proyecto',
    detalle: 'Aproximadamente una página.',
    nota: 'No pongas «Contexto del proyecto» como subtítulo: escribe la explicación directamente en párrafos.',
  },
  {
    titulo: 'Situación actual',
    puntos: [
      ['Descripción del sistema o proceso actual', 'explica cómo funciona el sistema o proceso que se desea crear, mejorar o reemplazar.'],
      ['Problemas identificados', 'enumera los principales inconvenientes o limitaciones del sistema actual (por ejemplo, falta de escalabilidad, integración deficiente o problemas de usabilidad).'],
      ['Impacto de los problemas', 'describe cómo afectan la operatividad, la eficiencia o la satisfacción de los usuarios.'],
      ['Necesidades no cubiertas', 'menciona las carencias o requerimientos que el sistema actual no satisface.'],
    ],
  },
  {
    titulo: 'Propuesta',
    puntos: [
      ['Solución propuesta', 'describe de manera clara y concisa la solución que se plantea desarrollar.'],
      ['Objetivos principales', 'enumera lo que se espera alcanzar con la implementación de la solución.'],
      ['Características clave', 'detalla las funcionalidades o componentes principales del nuevo sistema (por ejemplo, interfaz moderna, integración con otros sistemas o seguridad mejorada).'],
      ['Beneficios esperados', 'explica cómo la solución resolverá los problemas identificados y mejorará la situación actual.'],
    ],
  },
  {
    titulo: 'Definición del proyecto',
    puntos: [
      ['Propósito', 'qué se busca lograr.'],
      ['Componentes', 'los componentes principales del sistema.'],
      ['Funcionalidades', 'las funcionalidades clave que ofrecerá.'],
      ['Alcance conceptual', 'cómo se integrará con otros sistemas.'],
    ],
  },
  {
    titulo: 'Alcance',
    puntos: [
      ['Cobertura', 'áreas o unidades involucradas.'],
      ['Funcionalidades incluidas', 'las funcionalidades específicas que se desarrollarán.'],
      ['Límites', 'qué no se incluirá.'],
      ['Impacto esperado', 'en la operatividad y la eficiencia.'],
    ],
  },
  {
    titulo: 'Metodología del proyecto',
    puntos: [
      ['Enfoque', 'por ejemplo, ágil o en cascada.'],
      ['Etapas', 'análisis, diseño, desarrollo, pruebas e implementación.'],
      ['Herramientas y técnicas', 'las que se utilizarán.'],
      ['Gestión', 'por ejemplo, tableros Kanban o reuniones de seguimiento.'],
    ],
  },
  {
    titulo: 'Técnica de investigación',
    puntos: [
      ['Recolección de datos', 'entrevistas, encuestas o revisión documental.'],
      ['Participantes', 'quiénes participan en la recolección de datos.'],
      ['Análisis', 'cómo se analizarán los datos y se validarán los resultados.'],
      ['Herramientas', 'las que se usarán para procesar la información.'],
    ],
  },
];

// Taxonomía de Bloom (revisada).
export const bloom = [
  { nivel: 'Recordar', descripcion: 'Recuperar información relevante de la memoria.', verbos: ['Recordar', 'identificar', 'listar', 'nombrar', 'definir', 'describir'] },
  { nivel: 'Entender', descripcion: 'Comprender el significado de la información.', verbos: ['Explicar', 'interpretar', 'resumir', 'parafrasear', 'comparar', 'clasificar'] },
  { nivel: 'Aplicar', descripcion: 'Usar el conocimiento en situaciones nuevas.', verbos: ['Aplicar', 'ejecutar', 'implementar', 'resolver', 'usar', 'demostrar'] },
  { nivel: 'Analizar', descripcion: 'Descomponer la información en partes y entender sus relaciones.', verbos: ['Analizar', 'organizar', 'diferenciar', 'comparar', 'contrastar', 'estructurar'] },
  { nivel: 'Evaluar', descripcion: 'Juzgar el valor de algo según criterios y estándares.', verbos: ['Evaluar', 'criticar', 'justificar', 'argumentar', 'valorar', 'juzgar'] },
  { nivel: 'Crear', descripcion: 'Combinar elementos para formar un todo nuevo o proponer soluciones.', verbos: ['Crear', 'diseñar', 'proponer', 'formular', 'planear', 'construir', 'desarrollar'] },
];

// Ejemplos de objetivos: [verbo, resto de la oración].
export const objetivosGenerales = [
  ['Diseñar', 'una plataforma web para la administración y seguimiento de proyectos en empresas tecnológicas, optimizando la asignación de tareas y recursos.'],
  ['Desarrollar', 'un sistema de gestión de inventarios basado en la nube para mejorar la trazabilidad y el control de productos en almacenes de grandes empresas.'],
  ['Implementar', 'una aplicación móvil para la automatización de citas médicas, mejorando la experiencia de los pacientes y la eficiencia en la atención.'],
  ['Construir', 'una plataforma de e-learning interactiva que facilite el acceso a cursos y materiales educativos mediante inteligencia artificial.'],
  ['Optimizar', 'el rendimiento de bases de datos en sistemas de información empresariales mediante técnicas avanzadas de indexación y almacenamiento.'],
  ['Automatizar', 'procesos de pruebas de software mediante herramientas especializadas para garantizar la calidad y estabilidad de aplicaciones web y móviles.'],
  ['Integrar', 'soluciones de pago electrónico seguras en plataformas de comercio digital para mejorar la experiencia del usuario y la confiabilidad de las transacciones.'],
  ['Desarrollar', 'un sistema de monitoreo en tiempo real para redes de sensores IoT, permitiendo la supervisión remota de infraestructura crítica.'],
  ['Implementar', 'un sistema de autenticación biométrica en aplicaciones empresariales para reforzar la seguridad en el acceso a datos sensibles.'],
  ['Diseñar', 'una arquitectura de nube híbrida que garantice alta disponibilidad y escalabilidad de las aplicaciones desarrolladas por la empresa.'],
  ['Diseñar', 'una interfaz de usuario accesible e intuitiva para aplicaciones web, garantizando una experiencia óptima para usuarios con diferentes niveles de habilidad digital.'],
  ['Documentar', 'los flujos de integración API entre sistemas académicos heredados y nuevas plataformas digitales.'],
];

export const objetivosEspecificos = [
  ['Realizar', 'un análisis de requerimientos para identificar las necesidades específicas de las empresas en la gestión de inventarios mediante software automatizado.'],
  ['Diseñar', 'una arquitectura de sistema escalable que permita la administración eficiente de usuarios y permisos en una aplicación web empresarial.'],
  ['Implementar', 'un módulo de reportes y análisis de datos que facilite la toma de decisiones estratégicas en la empresa XYZ.'],
  ['Realizar', 'pruebas de usabilidad y rendimiento para garantizar la calidad y confiabilidad del sistema de gestión de inventarios.'],
  ['Construir', 'los módulos del sistema para la gestión automatizada de citas en una plataforma de atención al cliente basada en la nube.'],
  ['Integrar', 'una API de pagos en línea que permita procesar transacciones de manera segura dentro de una aplicación móvil de e-commerce.'],
  ['Capacitar', 'al personal de la empresa en el uso de la nueva plataforma de gestión de inventarios y brindar soporte técnico durante la fase de implementación.'],
  ['Documentar', 'la información técnica del software para el sistema de monitoreo y control de dispositivos IoT en entornos industriales.'],
  ['Optimizar', 'las consultas en bases de datos relacionales mediante la indexación y el uso de procedimientos almacenados para mejorar la eficiencia del sistema.'],
  ['Diseñar', 'una arquitectura de nube híbrida que garantice alta disponibilidad y escalabilidad de las aplicaciones desarrolladas por la empresa.'],
  ['Ejecutar', 'pruebas de penetración controladas en sistemas críticos para validar la resistencia frente a ataques externos.'],
  ['Documentar', 'los flujos de integración API entre sistemas académicos heredados y nuevas plataformas digitales.'],
  ['Establecer', 'un protocolo de recuperación de desastres que asegure la continuidad operativa de servidores críticos ante fallas catastróficas.'],
];

// Plan de contenido: [nivel de sangría, texto].
export const planContenido = [
  [0, 'DEDICATORIA'],
  [0, 'AGRADECIMIENTO'],
  [0, 'ÍNDICE GENERAL'],
  [0, 'ÍNDICE DE TABLAS Y FIGURAS (OPCIONAL)'],
  [0, 'INTRODUCCIÓN'],
  [0, 'RESUMEN (ABSTRACT)'],
  [0, '1. ANTECEDENTES DE LA EMPRESA'],
  [0, '2. DESCRIPCIÓN DEL PROYECTO'],
  [1, '2.1. ANÁLISIS DE LOS REQUERIMIENTOS DEL PROYECTO'],
  [2, '2.1.1. REQUERIMIENTOS FUNCIONALES'],
  [2, '2.1.2. REQUERIMIENTOS NO FUNCIONALES'],
  [1, '2.2. USUARIOS'],
  [1, '2.3. PRODUCTO'],
  [2, '2.3.1. DESCRIPCIÓN DEL PRODUCTO'],
  [2, '2.3.2. CARACTERÍSTICAS DEL PRODUCTO'],
  [0, '3. DESCRIPCIÓN DE LAS ACTIVIDADES EN LA EMPRESA'],
  [1, '3.1. INGENIERÍA DE SOFTWARE'],
  [2, '3.1.1. ANÁLISIS DE NECESIDADES'],
  [2, '3.1.2. DISEÑO DE SOFTWARE'],
  [0, '4. RESULTADOS OBTENIDOS EN LA PRÁCTICA'],
  [1, '4.1. LECCIONES APRENDIDAS'],
  [1, '4.2. INFORMES MENSUALES'],
  [0, 'CONCLUSIONES'],
  [0, 'RECOMENDACIONES'],
];
