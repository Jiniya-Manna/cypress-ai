describe('User Registration Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Should navigate to signup page', () => {
    cy.get('a[href="/login"]').click()
    cy.url().should('include', '/login')
    cy.get('.login-form').should('be.visible')
    cy.get('.signup-form').should('be.visible')
  })

  it('Should display signup form elements', () => {
    cy.get('a[href="/login"]').click()
    
    // Check signup form elements
    cy.get('input[data-qa="signup-name"]').should('be.visible')
    cy.get('input[data-qa="signup-email"]').should('be.visible')
    cy.get('button[data-qa="signup-button"]').should('be.visible')
  })

  it('Should show validation for empty fields', () => {
    cy.get('a[href="/login"]').click()
    
    // Try to signup without entering data
    cy.get('button[data-qa="signup-button"]').click()
    
    // Check for validation messages (adjust based on actual implementation)
    cy.get('input[data-qa="signup-name"]').should('have.attr', 'required')
  })

  it('Should navigate to account creation form', () => {
    const timestamp = Date.now()
    const testName = `TestUser${timestamp}`
    const testEmail = `test${timestamp}@example.com`
    
    cy.get('a[href="/login"]').click()
    
    // Fill signup form
    cy.get('input[data-qa="signup-name"]').type(testName)
    cy.get('input[data-qa="signup-email"]').type(testEmail)
    cy.get('button[data-qa="signup-button"]').click()
    
    // Verify we're on account creation page
    cy.url().should('include', '/signup')
    cy.get('b').should('contain', 'Enter Account Information')
  })

  it('Should create new user account', () => {
    const timestamp = Date.now()
    const userData = {
      name: `TestUser${timestamp}`,
      email: `test${timestamp}@example.com`,
      password: 'Test123456',
      firstName: 'Test',
      lastName: 'User',
      company: 'Test Company',
      address: '123 Test Street',
      address2: 'Apt 4B',
      state: 'California',
      city: 'Los Angeles',
      zipcode: '90001',
      mobileNumber: '1234567890'
    }
    
    // Navigate to signup
    cy.get('a[href="/login"]').click()
    
    // Fill initial signup form
    cy.get('input[data-qa="signup-name"]').type(userData.name)
    cy.get('input[data-qa="signup-email"]').type(userData.email)
    cy.get('button[data-qa="signup-button"]').click()
    
    // Fill account information form
    cy.get('input#id_gender1').check() // Mr. radio button
    cy.get('input[data-qa="password"]').type(userData.password)
    cy.get('input[data-qa="first_name"]').type(userData.firstName)
    cy.get('input[data-qa="last_name"]').type(userData.lastName)
    cy.get('input[data-qa="company"]').type(userData.company)
    cy.get('input[data-qa="address"]').type(userData.address)
    cy.get('input[data-qa="address2"]').type(userData.address2)
    
    // Select country (assuming first option or specific country)
    cy.get('select[data-qa="country"]').select('United States')
    
    cy.get('input[data-qa="state"]').type(userData.state)
    cy.get('input[data-qa="city"]').type(userData.city)
    cy.get('input[data-qa="zipcode"]').type(userData.zipcode)
    cy.get('input[data-qa="mobile_number"]').type(userData.mobileNumber)
    
    // Create account
    cy.get('button[data-qa="create-account"]').click()
    
    // Verify account creation success
    cy.get('b').should('contain', 'Account Created!')
    cy.get('a[data-qa="continue-button"]').click()
    
    // Verify logged in user
    cy.get('a[href="/logout"]').should('be.visible')
    cy.get('li').contains(`Logged in as ${userData.name}`).should('be.visible')
  })
})
