# GuíaPráctica

Guía paso a paso para hacer la **práctica profesional como trabajo de graduación** en la Universidad Tecnológica de Panamá (UTP).

<img width="1912" height="906" alt="image" src="https://github.com/user-attachments/assets/23dd094b-bac0-4a2e-8ca1-bc5349fa751f" />

Sitio: https://guiapractica.vercel.app

Cada facultad tiene su propia versión de la guía:

| Facultad | Ruta |
| --- | --- |
| Ingeniería de Sistemas Computacionales | `/` |
| Ciencias y Tecnología | `/facultad/cienciasytecnologia` |
| Ingeniería Civil | `/facultad/civil` |
| Ingeniería Eléctrica | `/facultad/electrica` |
| Ingeniería Industrial | `/facultad/industrial` |
| Ingeniería Mecánica | `/facultad/mecanica` |

Y en cada una, estas secciones:

- **Pasos**: el proceso de la práctica en orden. El estudiante puede marcar cada paso como hecho; el avance se guarda en su navegador.
- **Asesores**: docentes activos de la facultad, con búsqueda y filtro por departamento.
- **Anteproyecto**, **Informe final** y **Presentación**: qué pide cada facultad y cómo redactarlo y presentarlo.
- **Descargas**: todos los formatos de la facultad en un solo lugar. Salen de los botones de descarga de sus pasos.
- **Planificador**: el estudiante pone la fecha de inicio de su práctica (y, si quiere, la de sustentación) y ve cuándo vence cada entrega. Puede bajarlas en un `.ics` para su calendario o imprimirlas.
- **Preguntas frecuentes**: dudas comunes y de cada facultad, con enlace al paso que las explica.
- **Consigue tu práctica**: currículum y carta de presentación sin experiencia, y cómo preparar la entrevista.
- **Formato y herramientas**: estilos, índice automático y numeración de páginas en Word, errores frecuentes de formato y herramientas gratuitas.
- **Si algo sale mal**: qué hacer ante los problemas más comunes (rechazos, retrasos, asesor que no responde, antiplagio), con lo que dice cada facultad.
- **Tips**: consejos de redacción, organización y sustentación.
- **Sugerencias**: formulario para reportar errores o proponer mejoras, que llega por correo.

## Tecnologías

- [Astro 7](https://astro.build): todas las páginas se generan como HTML estático al compilar.
- [Tailwind CSS 4](https://tailwindcss.com) para los estilos.
- [Resend](https://resend.com) para enviar por correo las sugerencias.
- [Vercel](https://vercel.com) para el despliegue. El formulario de sugerencias es la única parte que corre en el servidor (`src/pages/api/send-suggestion.js`).

## Empezar

Necesitas Node.js 26 y pnpm 10.

```sh
pnpm install
pnpm dev      # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Genera el sitio en `dist/` |
| `pnpm actualizar-docentes` | Actualiza los JSON de docentes desde docentes.utp.ac.pa |

## Estructura

```text
src/
├── components/        Componentes de las páginas (pasos, asesores, botones, etc.)
│   └── pasos/mdx/     Componentes que se pueden usar dentro de los pasos
├── content/
│   └── pasos/         Pasos de cada facultad en MDX (<slug>.mdx)
├── data/
│   ├── facultades.js  Registro de las facultades: nombre, logo, ruta y JSON de docentes
│   ├── docentes.js    Carga los docentes de cada facultad
│   ├── data-*.json    Docentes de cada facultad (los actualiza un script)
│   ├── anteproyecto-data.js              Explicaciones y ejemplos comunes del anteproyecto
│   ├── anteproyecto-facultades.js        Anteproyecto o propuesta de cada facultad
│   ├── informe-final-data.js
│   ├── informe-presentacion-facultades.js  Informe y sustentación de cada facultad
│   ├── presentacion-data.js
│   ├── preguntas-data.js     Preguntas frecuentes, comunes y por facultad
│   ├── planificador-data.js  Plazos de cada facultad para el planificador
│   ├── conseguir-practica-data.js
│   ├── formato-data.js       Formato en Word y herramientas (lo de cada facultad sale de informe-presentacion-facultades.js)
│   ├── imprevistos-data.js   Casos de «Si algo sale mal», con notas por facultad
│   └── tips-data.js
├── layouts/           Plantilla común (cabecera, metadatos, pie)
├── pages/
│   ├── [...base]/     Todas las páginas de todas las facultades (inicio, pasos, asesores, etc.)
│   └── api/           Endpoint del formulario de sugerencias
├── styles/
└── utils/
    ├── plugin-pasos.mjs  Numera los pasos y arma el índice al compilar
    ├── pasos-fuente.js   Lee los pasos y sus descargas para Descargas, Preguntas y Planificador
    └── fechas.js         Cálculo de fechas del planificador
scripts/
├── actualizar-docentes.mjs
├── generar-cronograma.mjs  Genera la imagen del ejemplo de cronograma
├── generar-og.mjs          Genera la imagen para redes sociales de cada facultad
└── generar-ayuda-calendario.mjs  Genera los esquemas de Google Calendar de la ayuda del planificador
public/
├── documentos/        Formularios y modelos que se descargan desde los pasos
└── imagenes/
```

Las páginas de todas las facultades se generan desde `src/pages/[...base]/` con la lista de `src/data/facultades.js`. Sistemas vive en la raíz (`/`) y las demás en `/facultad/<slug>`.

## Tareas comunes

### Editar los pasos de una facultad

Los pasos de cada facultad están en `src/content/pasos/<slug>.mdx` (por ejemplo, `sistemas.mdx` o `civil.mdx`). MDX es Markdown que además acepta componentes: el texto se escribe como Markdown normal y cada paso va dentro de un `<Paso>`.

```mdx
---
title: GuíaPráctica - Pasos de la Facultad de Ingeniería Civil
description: Texto para buscadores (opcional).
---

<Paso id="busqueda-empresa" titulo="Búsqueda de la empresa">

Lo primero es **encontrar la empresa**. Puedes revisar la [bolsa de trabajo](https://bolsadetrabajo.utp.ac.pa/).

1. Un punto.
2. Otro punto.

</Paso>
```

- **Número e índice**: los pasos se numeran solos en el orden del archivo y el índice lateral se arma con sus títulos. Para reordenar, mueve el bloque completo.
- **`id`**: obligatorio y único en el archivo. No cambies el `id` de un paso que ya existe: es la clave con la que se guarda qué pasos marcó cada estudiante. Si dos pasos repiten `id`, el build falla.
- **Etiquetas en su propia línea**: escribe `<Paso ...>` y `</Paso>` (también `<Nota>`) cada una en su línea, separadas del texto por una línea en blanco. Si van en la misma línea que el texto, lo de adentro no admite párrafos ni listas.
- **Enlaces**: los que van a otros sitios se abren en una pestaña nueva automáticamente.
- **Plazos**: si cambias un plazo o un requisito, revisa también `src/data/preguntas-data.js`, `src/data/planificador-data.js` e `src/data/imprevistos-data.js`, que los resumen.

Componentes disponibles dentro de los pasos:

| Componente | Para qué |
| --- | --- |
| `<Nota title="..." tipo="aviso">` | Recuadro de nota. Sin `tipo` es informativa; `tipo="aviso"` la muestra como advertencia |
| `<DownloadButton fileUrl="/documentos/..." fileName="..." text="..." />` | Botón para descargar un documento de `public/documentos/` |
| `<Descargas>` | Agrupa varios `DownloadButton` uno al lado del otro |
| `<VerPaso paso="id" />` | Escribe «ver paso N» con el número actual de ese paso y un enlace. Si el `id` no existe, el build falla |

Para imágenes se usa `<img>` con `width`, `height` y `loading="lazy"` (Markdown no permite indicar el tamaño). Los componentes se registran en `src/components/pasos/mdx/index.js`.

### Actualizar los docentes

Una GitHub Action (`.github/workflows/actualizar-docentes.yml`) corre cada lunes, lee docentes.utp.ac.pa y, si hay cambios, abre un pull request con los JSON actualizados. Revisa los docentes nuevos antes de fusionarlo. El campo `activo` decide quién aparece en la página y el script lo conserva.

También se puede correr a mano con `pnpm actualizar-docentes` o desde la pestaña Actions.

### Agregar una facultad

1. Agrega la facultad a `src/data/facultades.js`.
2. Agrega su JSON de docentes en `src/data/` y su logo en `public/imagenes/logos_facultades/`.
3. Crea sus pasos en `src/content/pasos/<slug>.mdx`, con el mismo `slug` del registro.
4. Agrega lo que pide para el anteproyecto en `src/data/anteproyecto-facultades.js`, para el informe y la sustentación en `src/data/informe-presentacion-facultades.js`, y su fila de `delAnteproyecto` en `src/data/informe-final-data.js`.
5. Agrega sus preguntas en `src/data/preguntas-data.js`, sus plazos en `src/data/planificador-data.js` y, si aplica, sus notas en `src/data/imprevistos-data.js`.
6. Corre `node scripts/generar-og.mjs` para crear su imagen para redes sociales.

Todas las páginas, la barra de navegación y el script de docentes la toman del registro. Si una pregunta, un hito del planificador o un caso de «Si algo sale mal» apunta a un paso que no existe, el build falla. Si falta el archivo de pasos, el build falla indicándolo.

## Despliegue

Vercel despliega `master` en producción y crea una vista previa para cada pull request.
