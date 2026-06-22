const { defineConfig } = require("cypress");


module.exports = defineConfig({
  allowCypressEnv: false,
  reporterOptions: {
    reportDir: 'cypress/report',   // dossier de sortie
    charts: true,                  // activer les graphiques
    reportPageTitle: 'Rapport Cypress',
    embeddedScreenshots: true,     // inclure les screenshots
    inlineAssets: true,            // générer un seul fichier HTML
  },
  e2e: {
    // baseUrl: 'http://localhost:4200',
    baseUrl: "https://www.flashscore.fr",
    viewportWidth: 1000,
    viewportHeight: 660,
    pageLoadTimeout: 120000, // 2 minutes
    defaultCommandTimeout: 8000,
    retries: 2,
    video: true,
    screenshotOnRunFailure: true,
    supportFile: false,   // désactive le support file
  },

    env : {
      userEmail: "audrey@gmail.com",
          userPassword: "monMotDePasse123"
    },
    setupNodeEvents(on, config) {
  },
});



