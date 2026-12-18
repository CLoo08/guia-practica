// Contenido de la página «Formato y herramientas». Lo que pide cada facultad
// (márgenes, letra, interlineado) no está aquí: sale de las notas «Formato:»
// de src/data/informe-presentacion-facultades.js.
//
// Los menús son los de Word en español (Microsoft 365). En otras versiones
// pueden llamarse un poco distinto.

export const secciones = [
  { id: 'tu-facultad', titulo: 'El formato de tu facultad' },
  { id: 'estilos', titulo: 'Usa estilos para los títulos' },
  { id: 'indice', titulo: 'Índice automático' },
  { id: 'numeracion', titulo: 'Numeración de páginas' },
  { id: 'figuras', titulo: 'Figuras y tablas numeradas' },
  { id: 'errores', titulo: 'Errores frecuentes de formato' },
  { id: 'antes-de-entregar', titulo: 'Antes de entregar' },
  { id: 'herramientas', titulo: 'Herramientas útiles' },
];

/** Cómo numerar las páginas preliminares en romanos y el cuerpo desde 1. */
export const pasosNumeracion = [
  'Pon el cursor al final de la última página preliminar (antes de la introducción o del primer capítulo).',
  'Ve a Disposición › Saltos › Saltos de sección › Página siguiente. Ahora el documento tiene dos secciones.',
  'Haz doble clic en el encabezado o el pie de la primera página del cuerpo y desactiva «Vincular al anterior».',
  'En Insertar › Número de página › Formato del número de página, elige «Iniciar en: 1» para el cuerpo.',
  'En la sección preliminar, elige números romanos (i, ii, iii) con el mismo menú.',
  'Para que la portada no lleve número, marca «Primera página diferente» en el encabezado.',
];

/** [error, cómo evitarlo] */
export const errores = [
  ['Centrar o separar con espacios y Enter', 'Usa la alineación del párrafo y el espaciado anterior y posterior (Inicio › Párrafo). Activa «Mostrar todo» (¶) para ver los espacios y saltos de más.'],
  ['Empezar un capítulo con varios Enter', 'Inserta un salto de página (Ctrl + Enter) o marca «Salto de página anterior» en el estilo del Título 1.'],
  ['Imágenes que se mueven solas', 'Ponlas «En línea con el texto» (Formato de imagen › Ajustar texto) y céntralas como un párrafo.'],
  ['Un título solo al final de la página', 'Los estilos de título ya traen «Conservar con el siguiente». Si escribiste el título a mano, actívalo en Párrafo › Líneas y saltos de página.'],
  ['Tablas partidas sin encabezado', 'Selecciona la primera fila y marca «Repetir filas de título» (Presentación de tabla) para que el encabezado aparezca en cada página.'],
  ['Mezclar tipos y tamaños de letra', 'Al pegar texto de otra fuente usa «Mantener solo texto» (Ctrl + Mayús + V en Microsoft 365) para que tome el estilo del documento.'],
  ['Índice desactualizado', 'Después de cualquier cambio, clic derecho sobre el índice › Actualizar campo › Actualizar toda la tabla.'],
  ['Citas sin referencia o referencias sin citar', 'Antes de entregar, revisa que cada cita del texto esté en las referencias y que cada referencia se cite al menos una vez.'],
  ['Siglas sin definir', 'Escribe el nombre completo la primera vez que aparece cada sigla, con la sigla entre paréntesis. Si son muchas, agrega una lista de siglas.'],
];

export const revisionFinal = [
  'Guarda una copia en PDF (Archivo › Exportar › Crear PDF) y revísala completa: así la verá el tribunal.',
  'Comprueba que los números del índice coincidan con las páginas del PDF.',
  'Revisa que todas las figuras y tablas tengan número, título y fuente.',
  'Pasa el corrector de ortografía y lee el documento en voz alta, o pide a alguien que lo lea.',
  'Confirma con tu asesor el nombre del archivo y el formato en que se entrega.',
];

/** Herramientas agrupadas por para qué sirven. */
export const herramientas = [
  {
    grupo: 'Referencias',
    items: [
      { nombre: 'Zotero', href: 'https://www.zotero.org/', detalle: 'Gratis. Guarda tus fuentes desde el navegador e inserta las citas y la bibliografía en Word en APA o IEEE.' },
      { nombre: 'Mendeley', href: 'https://www.mendeley.com/', detalle: 'Gratis. Parecido a Zotero, con complemento para Word.' },
      { nombre: 'Administrar fuentes de Word', detalle: 'Ya viene en Word (Referencias › Administrar fuentes). Sirve si tienes pocas referencias.' },
    ],
  },
  {
    grupo: 'Cronograma y diagramas',
    items: [
      { nombre: 'GanttProject', href: 'https://www.ganttproject.biz/', detalle: 'Gratis. Para hacer el diagrama de Gantt del cronograma.' },
      { nombre: 'Excel u Hojas de cálculo de Google', detalle: 'Un Gantt sencillo se arma con una tabla y celdas coloreadas.' },
      { nombre: 'diagrams.net (draw.io)', href: 'https://app.diagrams.net/', detalle: 'Gratis. Diagramas de flujo, organigramas, planos sencillos y diagramas técnicos.' },
    ],
  },
  {
    grupo: 'Redacción',
    items: [
      { nombre: 'Diccionario de la lengua española (RAE)', href: 'https://dle.rae.es/', detalle: 'Para confirmar el significado y la ortografía de una palabra.' },
      { nombre: 'FundéuRAE', href: 'https://www.fundeu.es/', detalle: 'Dudas de uso: tildes, mayúsculas, siglas, extranjerismos.' },
      { nombre: 'LanguageTool', href: 'https://languagetool.org/es', detalle: 'Revisa ortografía y gramática; detecta errores que el corrector de Word deja pasar.' },
    ],
  },
  {
    grupo: 'Presentación',
    items: [
      { nombre: 'PowerPoint o Presentaciones de Google', detalle: 'Las más usadas en las sustentaciones. Lleva también una copia en PDF por si el equipo del salón no abre tu archivo.' },
      { nombre: 'Canva', href: 'https://www.canva.com/', detalle: 'Plantillas y diagramas sencillos. Descarga la presentación en PDF o PowerPoint para no depender de internet.' },
    ],
  },
  {
    grupo: 'Organización y respaldo',
    items: [
      { nombre: 'Trello o Notion', href: 'https://trello.com/', detalle: 'Para llevar la lista de tareas de la práctica y del informe.' },
      { nombre: 'OneDrive o Google Drive', detalle: 'Guarda el informe en la nube: si se daña la computadora no pierdes el trabajo, y puedes volver a una versión anterior.' },
    ],
  },
];
