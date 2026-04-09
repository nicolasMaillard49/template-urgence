// https://nuxt.com/docs/api/configuration/nuxt-config
import { config } from './config'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss'],

  app: {
    head: {
      title: config.seoTitre,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: config.seoDescription },
        { name: 'theme-color', content: '#DC2626' },
        // Open Graph
        { property: 'og:title', content: config.seoTitre },
        { property: 'og:description', content: config.seoDescription },
        { property: 'og:type', content: 'website' },
        // Mobile
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800;900&display=swap',
        },
      ],
    },
  },

  // Vercel-ready
  nitro: {
    preset: 'vercel',
  },

  // Alias config global
  runtimeConfig: {
    public: {
      telephone: config.telephone,
      nom: config.nom,
      metier: config.metier,
    },
  },
})
