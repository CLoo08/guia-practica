# GuíaPráctica

Guía paso a paso para hacer la **práctica profesional como trabajo de graduación** en la Universidad Tecnológica de Panamá (UTP).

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
- **Ejemplos**: estructura del anteproyecto y cómo redactarlo.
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
cp .env.example .env   # y rellena los valores (ver «Variables de entorno»)
pnpm dev               # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Genera el sitio en `dist/` |
| `pnpm actualizar-docentes` | Actualiza los JSON de docentes desde docentes.utp.ac.pa |

## Variables de entorno

Solo las necesita el formulario de sugerencias. El resto del sitio funciona sin ellas.

| Variable | Para qué |
| --- | --- |
| `RESEND_API_KEY` | Clave de la API de Resend |
| `SUGGESTIONS_TO_EMAIL` | Correo que recibe las sugerencias |
| `SUGGESTIONS_FROM_EMAIL` | Opcional. Remitente de un dominio verificado en Resend |

En producción se configuran en el proyecto de Vercel. Nunca subas el archivo `.env` al repositorio.

## Estructura

```text
src/
├── components/        Componentes de las páginas (pasos, asesores, botones, etc.)
├── data/
│   ├── facultades.js  Registro de las facultades: nombre, logo, ruta y JSON de docentes
│   ├── docentes.js    Carga los docentes de cada facultad
│   ├── data-*.json    Docentes de cada facultad (los actualiza un script)
│   ├── ejemplos-data.js
│   └── tips-data.js
├── layouts/           Plantilla común (cabecera, metadatos, pie)
├── pages/
│   ├── [...base]/     Inicio, asesores, ejemplos, tips y sugerencias de todas las facultades
│   ├── facultad/      Pasos de cada facultad (salvo Sistemas)
│   ├── pasos.astro    Pasos de Sistemas
│   └── api/           Endpoint del formulario de sugerencias
└── styles/
scripts/
└── actualizar-docentes.mjs
public/
├── documentos/        Formularios y modelos que se descargan desde los pasos
└── imagenes/
```

Las páginas que comparten todas las facultades se generan desde `src/pages/[...base]/` con la lista de `src/data/facultades.js`. Sistemas vive en la raíz (`/`) y las demás en `/facultad/<slug>`.

## Tareas comunes

### Editar los pasos de una facultad

Los pasos están en `src/pages/facultad/<slug>/pasos.astro` (los de Sistemas, en `src/pages/pasos.astro`). No cambies el `id` de un paso que ya existe: es la clave con la que se guarda qué pasos marcó cada estudiante.

### Actualizar los docentes

Una GitHub Action (`.github/workflows/actualizar-docentes.yml`) corre cada lunes, lee docentes.utp.ac.pa y, si hay cambios, abre un pull request con los JSON actualizados. Revisa los docentes nuevos antes de fusionarlo. El campo `activo` decide quién aparece en la página y el script lo conserva.

También se puede correr a mano con `pnpm actualizar-docentes` o desde la pestaña Actions.

### Agregar una facultad

1. Agrega la facultad a `src/data/facultades.js`.
2. Agrega su JSON de docentes en `src/data/` y su logo en `public/imagenes/logos_facultades/`.
3. Crea su página de pasos.

El inicio, los asesores, los ejemplos, los tips, las sugerencias, la barra de navegación y el script de docentes la toman del registro.

## Despliegue

Vercel despliega `master` en producción y crea una vista previa para cada pull request.
