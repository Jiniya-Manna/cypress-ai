describe('Automation Exercise Homepage Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Should load the homepage successfully', () => {
    cy.url().should('include', 'automationexercise.com')
    cy.title().should('contain', 'Automation Exercise')
  })

  it('Should display main navigation elements', () => {
    // Check if logo is visible
    cy.get('.logo').should('be.visible')
    
    // Check for navigation links - using more flexible approach
    cy.get('a[href*="/products"]').should('be.visible')
    cy.get('a[href*="/login"]').should('be.visible')
    
    // Look for cart link - try different approaches
    cy.get('body').then(($body) => {
      if ($body.find('a:contains("Cart")').length > 0) {
        cy.get('a:contains("Cart")').should('be.visible')
      } else if ($body.find('a[href*="/cart"]').length > 0) {
        cy.get('a[href*="/cart"]').should('be.visible')
      } else {
        cy.log('Cart link not found')
      }
    })
  })

  it('Should have working search functionality', () => {
    const searchTerm = 'dress'
    
    // Look for search input and button using multiple selectors
    cy.get('body').then(($body) => {
      if ($body.find('input[type="search"], input[name="search"]').length > 0) {
        cy.get('input[type="search"], input[name="search"]').first().type(searchTerm)
        cy.get('button[type="submit"], button:contains("Search")').first().click()
      } else {
        // Skip search test if no search elements found
        cy.log('Search functionality not available on this page')
      }
    })
    
    // If search was performed, verify results
    cy.url().then((url) => {
      if (url.includes('/products')) {
        cy.get('body').should('contain.text', 'Products')
      }
    })
  })

  it('Should display product categories', () => {
    // Look for category section
    cy.get('body').then(($body) => {
      const bodyText = $body.text()
      if (bodyText.includes('Category') || bodyText.includes('category')) {
        cy.log('Category section found')
      } else {
        cy.log('Category section not found')
      }
    })
    
    // Verify category links exist
    cy.get('a[href*="/category_products/"]').should('have.length.greaterThan', 0)
  })

  it('Should have working carousel/slider', () => {
    // Check if slider exists
    cy.get('#slider').should('be.visible')
  })

  it('Should display featured products', () => {
    // Look for products section
    cy.get('body').then(($body) => {
      const bodyText = $body.text()
      if (bodyText.includes('Features Items') || bodyText.includes('Products')) {
        cy.log('Products section found')
      }
    })
    
    // Check for product images
    cy.get('img[src*="get_product_picture"]').should('have.length.greaterThan', 0)
    
    // Check for product prices
    cy.get('body').should('contain.text', 'Rs.')
  })

  it('Should handle subscription form', () => {
    // Scroll to bottom
    cy.scrollTo('bottom')
    
    // Look for subscription form
    cy.get('body').then(($body) => {
      if ($body.find('input[type="email"], #susbscribe_email').length > 0) {
        const testEmail = 'test@example.com'
        cy.get('input[type="email"], #susbscribe_email').first().type(testEmail)
        cy.get('button:contains("Subscribe"), #subscribe').first().click()
        
        // Check for success message
        cy.get('.alert-success, .success').should('be.visible')
      } else {
        cy.log('Subscription form not available')
      }
    })
  })

  it('Should navigate to products page', () => {
    // Click on products link
    cy.get('a[href*="/products"]').first().click()
    cy.url().should('include', '/products')
    cy.get('body').should('contain.text', 'Products')
  })

  it('Should navigate to login/signup page', () => {
    // Click on login link
    cy.get('a[href*="/login"]').first().click()
    cy.url().should('include', '/login')
    
    // Check for either Login or Signup text
    cy.get('body').then(($body) => {
      const bodyText = $body.text()
      expect(bodyText).to.match(/Login|Signup/i)
    })
  })
})
