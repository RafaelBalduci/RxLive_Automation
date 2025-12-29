//const { defineConfig } = require('cypress')
//
//module.exports = defineConfig({
//  // setupNodeEvents can be defined in either
//  // the e2e or component configuration
//  e2e: {
//    setupNodeEvents(on, config) {
//      on('before:browser:launch', (browser, launchOptions) => {
//        // supply the absolute path to an unpacked extension's folder
//        // NOTE: extensions cannot be loaded in headless Chrome
//        launchOptions.extensions.push('C:/Users/patel/AppData/Local/Google/Chrome/User Data/Default/Extensions')
//
//        return launchOptions
//      })
//    },
//  },
//})

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  blockHosts: '*am.nhsidentity.spineservices.nhs.uk*',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

