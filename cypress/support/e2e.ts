// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Add custom commands or global configurations here

// Global beforeEach hook for setup
beforeEach(() => {
  // Clear local storage before each test
  cy.clearLocalStorage()
  // Clear cookies before each test
  cy.clearCookies()
})

// Handle uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  if (err.message.includes('Script error')) {
    return false
  }
  return true
})

// Type declarations for custom commands
declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<Element>
      navigateToPage(page: string): Chainable<Element>
      verifyElementVisible(selector: string): Chainable<Element>
      waitForPageLoad(): Chainable<Element>
    }
  }
}
