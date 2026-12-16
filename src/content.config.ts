import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Pasos de la práctica profesional de cada facultad, uno por archivo:
// src/content/pasos/<slug de la facultad>.mdx (el slug es el de src/data/facultades.js).
const pasos = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/pasos' }),
  schema: z.object({
    /** Título de la pestaña del navegador. */
    title: z.string(),
    /** Descripción para buscadores; si falta, se usa la general del sitio. */
    description: z.string().optional(),
  }),
});

export const collections = { pasos };
