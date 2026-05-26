// Custom Cypress commands

// Custom command to login (if needed later)
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.get('a[href="/login"]').click()
  cy.get('input[data-qa="login-email"]').type(email)
  cy.get('input[data-qa="login-password"]').type(password)
  cy.get('button[data-qa="login-button"]').click()
})

// Custom command to navigate to a specific page
Cypress.Commands.add('navigateToPage', (page: string) => {
  cy.get(`a[href="/${page}"]`).click()
})

// Custom command to verify element visibility
Cypress.Commands.add('verifyElementVisible', (selector: string) => {
  cy.get(selector).should('be.visible')
})

// Custom command to wait for page load
Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('be.visible')
})
