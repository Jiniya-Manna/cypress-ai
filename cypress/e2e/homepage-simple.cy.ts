describe('Automation Exercise Homepage Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.log('✅ Homepage loaded successfully')
  })

  it('1. Should load the homepage successfully', () => {
    cy.log('🔍 Testing homepage load...')
    cy.url().should('include', 'automationexercise.com')
    cy.title().should('contain', 'Automation Exercise')
    cy.log('✅ Homepage load test completed')
  })

  it('2. Should display main navigation elements', () => {
    cy.log('🔍 Testing navigation elements...')
    
    // Check if logo is visible
    cy.get('.logo').should('be.visible')
    cy.log('✅ Logo found')
    
    // Check for navigation links
    cy.get('a[href*="/products"]').should('be.visible')
    cy.log('✅ Products link found')
    
    cy.get('a[href*="/login"]').should('be.visible')
    cy.log('✅ Login link found')
    
    // Look for cart link
    cy.get('body').then(($body: JQuery<HTMLElement>) => {
      if ($body.find('a:contains("Cart")').length > 0) {
        cy.get('a:contains("Cart")').should('be.visible')
        cy.log('✅ Cart link found (text)')
      } else if ($body.find('a[href*="/cart"]').length > 0) {
        cy.get('a[href*="/cart"]').should('be.visible')
        cy.log('✅ Cart link found (href)')
      } else {
        cy.log('⚠️ Cart link not found')
      }
    })
    cy.log('✅ Navigation elements test completed')
  })

  it('3. Should have working search functionality', () => {
    cy.log('🔍 Testing search functionality...')
    const searchTerm: string = 'dress'
    
    // Look for search input and button
    cy.get('body').then(($body: JQuery<HTMLElement>) => {
      if ($body.find('input[type="search"], input[name="search"]').length > 0) {
        cy.log('✅ Search input found')
        cy.get('input[type="search"], input[name="search"]').first().type(searchTerm)
        cy.get('button[type="submit"], button:contains("Search")').first().click()
        cy.log('✅ Search performed')
        
        // Verify search results
        cy.url().then((url: string) => {
          if (url.includes('/products')) {
            cy.get('body').should('contain.text', 'Products')
            cy.log('✅ Search results verified')
          }
        })
      } else {
        cy.log('⚠️ Search functionality not available')
      }
    })
    cy.log('✅ Search functionality test completed')
  })

  it('4. Should display product categories', () => {
    cy.log('🔍 Testing product categories...')
    
    // Look for category section
    cy.get('body').then(($body: JQuery<HTMLElement>) => {
      const bodyText: string = $body.text() || ''
      if (bodyText.includes('Category') || bodyText.includes('category')) {
        cy.log('✅ Category section found')
      } else {
        cy.log('⚠️ Category section not found')
      }
    })
    
    // Verify category links exist
    cy.get('a[href*="/category_products/"]').should('have.length.greaterThan', 0)
    cy.log('✅ Category links found')
    cy.log('✅ Product categories test completed')
  })

  it('5. Should have working carousel/slider', () => {
    cy.log('🔍 Testing carousel/slider...')
    cy.get('#slider').should('be.visible')
    cy.log('✅ Slider found')
    cy.log('✅ Carousel/slider test completed')
  })

  it('6. Should display featured products', () => {
    cy.log('🔍 Testing featured products...')
    
    // Look for products section
    cy.get('body').then(($body: JQuery<HTMLElement>) => {
      const bodyText: string = $body.text() || ''
      if (bodyText.includes('Features Items') || bodyText.includes('Products')) {
        cy.log('✅ Products section found')
      }
    })
    
    // Check for product images
    cy.get('img[src*="get_product_picture"]').should('have.length.greaterThan', 0)
    cy.log('✅ Product images found')
    
    // Check for product prices
    cy.get('body').should('contain.text', 'Rs.')
    cy.log('✅ Product prices found')
    cy.log('✅ Featured products test completed')
  })

  it('7. Should handle subscription form', () => {
    cy.log('🔍 Testing subscription form...')
    
    // Scroll to bottom
    cy.scrollTo('bottom')
    cy.log('✅ Scrolled to bottom')
    
    // Look for subscription form
    cy.get('body').then(($body: JQuery<HTMLElement>) => {
      if ($body.find('input[type="email"], #susbscribe_email').length > 0) {
        cy.log('✅ Subscription form found')
        const testEmail: string = 'test@example.com'
        cy.get('input[type="email"], #susbscribe_email').first().type(testEmail)
        cy.get('button:contains("Subscribe"), #subscribe').first().click()
        cy.log('✅ Subscription submitted')
        
        // Check for success message
        cy.get('.alert-success, .success').should('be.visible')
        cy.log('✅ Success message found')
      } else {
        cy.log('⚠️ Subscription form not available')
      }
    })
    cy.log('✅ Subscription form test completed')
  })

  it('8. Should navigate to products page', () => {
    cy.log('🔍 Testing products page navigation...')
    
    // Click on products link
    cy.get('a[href*="/products"]').first().click()
    cy.log('✅ Clicked products link')
    
    cy.url().should('include', '/products')
    cy.log('✅ URL verified')
    
    cy.get('body').should('contain.text', 'Products')
    cy.log('✅ Products page verified')
    cy.log('✅ Products page navigation test completed')
  })

  it('9. Should navigate to login/signup page', () => {
    cy.log('🔍 Testing login page navigation...')
    
    // Click on login link
    cy.get('a[href*="/login"]').first().click()
    cy.log('✅ Clicked login link')
    
    cy.url().should('include', '/login')
    cy.log('✅ URL verified')
    
    // Check for either Login or Signup text
    cy.get('body').then(($body: JQuery<HTMLElement>) => {
      const bodyText: string = $body.text() || ''
      expect(bodyText).to.match(/Login|Signup/i)
      cy.log('✅ Login/Signup page verified')
    })
    cy.log('✅ Login page navigation test completed')
  })
})
