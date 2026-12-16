// Componentes que reciben los pasos escritos en MDX (src/content/pasos/*.mdx).
// Se pasan al renderizar, así que los archivos MDX no necesitan imports.
import Paso from '@/components/pasos/Paso.astro';
import Nota from '@/components/Nota.astro';
import DownloadButton from '@/components/DownloadButton.astro';
import Enlace from './Enlace.astro';
import Descargas from './Descargas.astro';
import Destacado from './Destacado.astro';
import ListaVinetas from './ListaVinetas.astro';
import ListaNumerada from './ListaNumerada.astro';
import VerPaso from './VerPaso.astro';

export const componentesPasos = {
  Paso,
  Nota,
  DownloadButton,
  Descargas,
  VerPaso,
  a: Enlace,
  strong: Destacado,
  ul: ListaVinetas,
  ol: ListaNumerada,
};
