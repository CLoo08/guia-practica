// Lee el texto fuente de los pasos (src/content/pasos/<slug>.mdx) para las
// páginas que necesitan saber qué pasos y documentos tiene cada facultad sin
// renderizarlos: Descargas y el Planificador.
//
// Los pasos siguen siendo la única fuente: un documento aparece en Descargas
// porque hay un <DownloadButton> dentro de algún <Paso>.

const fuentes = import.meta.glob('../content/pasos/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Atributos escritos como texto (nombre="valor") de una etiqueta. */
const atributos = (etiqueta) =>
  Object.fromEntries([...etiqueta.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

/**
 * Pasos de una facultad en el orden del archivo, con los documentos que se
 * descargan en cada uno. El número es el mismo que les pone plugin-pasos.mjs.
 * @param {string} slug
 * @returns {{ id: string, titulo: string, numero: number,
 *   descargas: { fileUrl: string, fileName: string, text: string }[] }[]}
 */
export function pasosDe(slug) {
  const fuente = fuentes[`../content/pasos/${slug}.mdx`];
  if (typeof fuente !== 'string') throw new Error(`Falta src/content/pasos/${slug}.mdx`);

  // Sin los comentarios {/* */}, que traen un <Paso> de ejemplo.
  const sinComentarios = fuente.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
  const bloques = [...sinComentarios.matchAll(/<Paso\s([^>]*)>([\s\S]*?)<\/Paso>/g)];

  return bloques.map(([, atributosPaso, contenido], i) => {
    const { id, titulo } = atributos(atributosPaso);
    const descargas = [...contenido.matchAll(/<DownloadButton\s([\s\S]*?)\/>/g)].map(([, a]) => {
      const { fileUrl, fileName, text } = atributos(a);
      if (!fileUrl || !fileName || !text) {
        throw new Error(`src/content/pasos/${slug}.mdx: un <DownloadButton> del paso «${id}» necesita fileUrl, fileName y text escritos como texto.`);
      }
      return { fileUrl, fileName, text };
    });
    return { id, titulo, numero: i + 1, descargas };
  });
}
