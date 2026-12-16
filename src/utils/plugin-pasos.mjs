// Plugin de Sätteri (el procesador de Markdown de Astro) para los pasos
// escritos en MDX (src/content/pasos/*.mdx).
//
// Recorre los <Paso id="..." titulo="..."> en el orden en que aparecen y:
// - le pone a cada uno su número (atributo «numero»), para no numerarlos a mano;
// - publica la lista { id, titulo } en el frontmatter, que la página lee con
//   render(entrada).remarkPluginFrontmatter.pasos para armar el índice.
//
// El id es la clave con la que se guarda en el navegador qué pasos marcó el
// estudiante: cambiarlo hace que ese paso aparezca otra vez sin marcar.

const atributo = (nodo, nombre) =>
  nodo.attributes.find((a) => a.type === 'mdxJsxAttribute' && a.name === nombre)?.value;

/** @type {import('satteri').MdastPluginInstance} */
export const pluginPasos = {
  name: 'guiapractica-pasos',
  mdxJsxFlowElement(nodo, ctx) {
    if (nodo.name !== 'Paso') return;

    const archivo = ctx.fileURL?.pathname ?? 'MDX';
    const id = atributo(nodo, 'id');
    const titulo = atributo(nodo, 'titulo');
    if (typeof id !== 'string' || typeof titulo !== 'string') {
      throw new Error(`${archivo}: cada <Paso> necesita id="..." y titulo="..." escritos como texto.`);
    }

    const frontmatter = ctx.data.astro.frontmatter;
    frontmatter.pasos ??= [];
    if (frontmatter.pasos.some((p) => p.id === id)) {
      throw new Error(`${archivo}: el id «${id}» está repetido en dos pasos.`);
    }
    frontmatter.pasos.push({ id, titulo });
    ctx.setAttribute(nodo, 'numero', String(frontmatter.pasos.length));
  },
};
