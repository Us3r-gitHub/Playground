// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["nuxt-pglite"],
  pglite: {
    client: {
      extensions: ['live'],
      options: {
        dataDir: 'idb://nuxt-pglite',
      },
    },
    server: {
      enabled: false,
    },
  },
});
