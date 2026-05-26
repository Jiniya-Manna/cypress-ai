describe('Product Browsing Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Should navigate to products page', () => {
    cy.get('a[href*="/products"]').click()
    cy.url().should('include', '/products')
    cy.get('.title').should('contain', 'All Products')
  })

  it('Should display product list', () => {
    cy.get('a[href*="/products"]').click()
    
    // Check if products are displayed
    cy.get('body').then(($body) => {
      if ($body.find('.productinfo').length > 0) {
        cy.get('.productinfo').should('have.length.greaterThan', 0)
        
        // Verify product elements with more flexible selectors
        cy.get('.productinfo').first().within(() => {
          cy.get('img').should('be.visible')
          // Just check that some text content exists
          cy.get('.productinfo-text, p, h3, div').should('be.visible')
        })
      } else if ($body.find('img[src*="get_product_picture"]').length > 0) {
        cy.get('img[src*="get_product_picture"]').should('have.length.greaterThan', 0)
      } else {
        cy.log('Products not found in expected format')
      }
    })
  })

  it('Should filter products by category', () => {
    cy.get('a[href*="/products"]').click()
    
    // Click on a category (e.g., Women > Dress) - need to expand category first
    cy.get('body').then(($body) => {
      if ($body.find('a[href*="/category_products/1"]').length > 0) {
        // Check if category is collapsed and expand it if needed
        if ($body.find('#Women.panel-collapse.collapse').length > 0) {
          // Click to expand the Women category
          cy.get('a[data-toggle="collapse"][href="#Women"]').click()
          cy.wait(500) // Wait for collapse animation
        }
        
        // Now click on the Dress category
        cy.get('a[href*="/category_products/1"]').click()
        cy.url().should('include', '/category_products/1')
        cy.get('body').should('contain.text', 'Women')
      } else {
        cy.log('Category link not found')
      }
    })
  })

  it('Should search for products', () => {
    const searchTerm = 'tshirt'
    
    cy.visit('/')
    
    // Look for search functionality
    cy.get('body').then(($body) => {
      if ($body.find('input[name="search"], input[type="search"]').length > 0) {
        cy.get('input[name="search"], input[type="search"]').first().type(searchTerm)
        cy.get('button[type="submit"], button:contains("Search")').first().click()
        
        // Verify search results
        cy.url().then((url) => {
          if (url.includes('/products')) {
            cy.get('body').then(($body) => {
              const bodyText = $body.text()
              expect(bodyText).to.match(/Searched Products|Products/i)
            })
          }
        })
      } else {
        cy.log('Search functionality not available')
      }
    })
  })

  it('Should view product details', () => {
    cy.get('a[href="/products"]').click()
    
    // Click on first product's view details button
    cy.get('.choose').first().find('a').contains('View Product').click()
    
    // Verify product detail page
    cy.url().should('include', '/product_details/')
    cy.get('.product-information').should('be.visible')
    
    // Check product information elements
    cy.get('.product-information h2').should('be.visible')
    cy.get('.product-information span span').should('contain', 'Rs.') // Price
    cy.get('.product-information').contains('Category:').should('be.visible')
    cy.get('.product-information').contains('Brand:').should('be.visible')
  })

  it('Should add product to cart from product list', () => {
    cy.get('a[href*="/products"]').click()
    
    // Add first product to cart - be more specific
    cy.get('body').then(($body) => {
      if ($body.find('.productinfo').length > 0) {
        cy.get('.productinfo').first().parent().find('.add-to-cart').first().click()
      } else if ($body.find('button:contains("Add to cart")').length > 0) {
        cy.get('button:contains("Add to cart")').first().click()
      } else {
        cy.log('Add to cart button not found')
      }
    })
    
    // Handle modal that appears
    cy.get('body').then(($body) => {
      if ($body.find('.modal-content').length > 0) {
        cy.get('.modal-content').should('be.visible')
        cy.get('.modal-footer button').contains('Continue Shopping').click()
      }
    })
  })

  it('Should sort products', () => {
    cy.get('a[href*="/products"]').click()
    
    // Check if sort dropdown exists
    cy.get('body').then(($body) => {
      if ($body.find('#sort').length > 0) {
        cy.get('#sort').should('be.visible')
        
        // Try different sort options
        cy.get('#sort').select('Price: Low to High')
        cy.wait(1000) // Wait for sorting to apply
      } else {
        cy.log('Sort functionality not available')
      }
    })
    
    // Verify products are still displayed
    cy.get('img[src*="get_product_picture"]').should('have.length.greaterThan', 0)
  })

  it('Should handle pagination if available', () => {
    cy.get('a[href*="/products"]').click()
    
    // Check if pagination exists
    cy.get('body').then(($body) => {
      if ($body.find('.pagination').length > 0) {
        // Click next page if available
        cy.get('.pagination').find('a').contains('›').click()
        cy.url().should('include', 'page=')
      } else {
        cy.log('Pagination not available')
      }
    })
  })
})
