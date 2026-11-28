import { defineConfig } from '@playwright/test';

// Configuration globale des tests API Restful-Booker
export default defineConfig({
  // Dossier où Playwright cherche les fichiers de tests (*.spec.ts)
  testDir: './tests',

  // Temps maximum pour un test (30 s : l'API gratuite peut être lente au réveil)
  timeout: 30_000,

  // En CI (GitHub Actions) on retente 2 fois si le test échoue, en local 0 fois
  retries: process.env.CI ? 2 : 0,

  // Rapports : liste dans le terminal + rapport HTML (sans l'ouvrir automatiquement)
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // URL de base : dans les tests on écrit '/auth' au lieu de l'URL complète
    baseURL: 'https://restful-booker.herokuapp.com',

    // Headers envoyés avec chaque requête API
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  },
});