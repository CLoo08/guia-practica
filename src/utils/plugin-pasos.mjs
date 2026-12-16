// Plugin de Sätteri (el procesador de Markdown de Astro) para los pasos
// escritos en MDX (src/content/pasos/*.mdx).
//
// Recorre los <Paso id="..." titulo="..."> en el orden en que aparecen y:
// - le pone a cada uno su número (atributo «numero»), para no numerarlos a mano;
// - publica la lista { id, titulo } en el frontmatter, que la página lee con
//   render(entrada).remarkPluginFrontmatter.pasos para armar el índice.
//
// También resuelve <VerPaso paso="id" />, una referencia a otro paso del mismo
// archivo: le pone el número que ese paso tiene ahora, así no queda desfasada
// si se agregan o quitan pasos.
//
// El id es la clave con la que se guarda en el navegador qué pasos marcó el
// estudiante: cambiarlo hace que ese paso aparezca otra vez sin marcar.

const atributo = (nodo, nombre) =>
  nodo.attributes.find((a) => a.type === 'mdxJsxAttribute' && a.name === nombre)?.value;

const archivoDe = (ctx) => ctx.fileURL?.pathname ?? 'MDX';

// Ids de los pasos en el orden del archivo. Se leen del texto fuente (sin los
// comentarios {/* */}) para que <VerPaso> también pueda apuntar a un paso que
// aparece más adelante.
const ordenPorFuente = new Map();
function ordenDePasos(fuente) {
  if (!ordenPorFuente.has(fuente)) {
    const sinComentarios = fuente.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
    ordenPorFuente.set(fuente, [...sinComentarios.matchAll(/<Paso\s+id="([^"]+)"/g)].map((m) => m[1]));
  }
  return ordenPorFuente.get(fuente);
}

/** @type {import('satteri').MdastPluginInstance} */
export const pluginPasos = {
  name: 'guiapractica-pasos',
  mdxJsxFlowElement(nodo, ctx) {
    if (nodo.name !== 'Paso') return;

    const id = atributo(nodo, 'id');
    const titulo = atributo(nodo, 'titulo');
    if (typeof id !== 'string' || typeof titulo !== 'string') {
      throw new Error(`${archivoDe(ctx)}: cada <Paso> necesita id="..." y titulo="..." escritos como texto.`);
    }

    const frontmatter = ctx.data.astro.frontmatter;
    frontmatter.pasos ??= [];
    if (frontmatter.pasos.some((p) => p.id === id)) {
      throw new Error(`${archivoDe(ctx)}: el id «${id}» está repetido en dos pasos.`);
    }
    frontmatter.pasos.push({ id, titulo });
    ctx.setAttribute(nodo, 'numero', String(frontmatter.pasos.length));
  },
  mdxJsxTextElement(nodo, ctx) {
    if (nodo.name !== 'VerPaso') return;

    const paso = atributo(nodo, 'paso');
    const posicion = typeof paso === 'string' ? ordenDePasos(ctx.source).indexOf(paso) : -1;
    if (posicion < 0) {
      throw new Error(`${archivoDe(ctx)}: <VerPaso paso="${paso}" /> no apunta a ningún paso de este archivo.`);
    }
    ctx.setAttribute(nodo, 'numero', String(posicion + 1));
  },
};
