// frontend/nuxt.config.ts
export default defineNuxtConfig({
  // Nuxt 4 uyumluluğu için bu tarih kritik
  compatibilityDate: "2024-04-03",

  devtools: { enabled: true },

  // Gerekli modüller
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt"],

  // CSS yolu: Dosyayı app içine taşıdığımız için artık kök dizinden (~/) 
  // veya direkt yanındaki dosyayı (.) görecek şekilde ayarlanmalı.
  css: ["~/main.css"],

  // Nuxt 4'ün bu yeni klasör yapısını (app/ klasörü) tam tanıması için bu ayar şart:
  future: {
    compatibilityVersion: 4,
  },

  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      title: "MHRS - Hastane Randevu Sistemi",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
    },
  },
});