# Cypress E2E Tests for Automation Exercise

This project contains end-to-end tests for https://automationexercise.com using Cypress.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Open Cypress Test Runner:
```bash
npm run cypress:open
```

## Running Tests

### Interactive Mode (Recommended for development)
```bash
npm run cypress:open
```

### Headless Mode (Recommended for CI/CD)
```bash
npm run cypress:run:headless
```

### Run specific browser
```bash
npm run cypress:run:chrome
npm run cypress:run:firefox
```

### Run specific test file
```bash
npx cypress run --spec "cypress/e2e/homepage.cy.js"
```

## Test Structure

### Test Files
- `cypress/e2e/homepage.cy.js` - Homepage functionality tests
- `cypress/e2e/user-registration.cy.js` - User registration and account creation tests
- `cypress/e2e/product-browsing.cy.js` - Product browsing and search tests

### Configuration
- `cypress.config.js` - Cypress configuration
- `cypress/support/e2e.js` - Global test setup and hooks
- `cypress/support/commands.js` - Custom Cypress commands

## Test Coverage

### Homepage Tests
- ✅ Page load verification
- ✅ Navigation elements
- ✅ Search functionality
- ✅ Product categories
- ✅ Featured products
- ✅ Subscription form

### User Registration Tests
- ✅ Navigation to signup
- ✅ Form validation
- ✅ Account creation flow
- ✅ User verification

### Product Browsing Tests
- ✅ Product listing
- ✅ Category filtering
- ✅ Search functionality
- ✅ Product details view
- ✅ Add to cart
- ✅ Sorting options

## Custom Commands

The project includes custom commands in `cypress/support/commands.js`:

- `cy.login(email, password)` - User login
- `cy.navigateToPage(page)` - Navigate to specific page
- `cy.verifyElementVisible(selector)` - Verify element visibility
- `cy.waitForPageLoad()` - Wait for page to fully load

## Configuration Details

- Base URL: https://automationexercise.com
- Viewport: 1280x720
- Default timeout: 10 seconds
- Video recording: Enabled
- Screenshots on failure: Enabled

## Best Practices Used

1. **Page Object Pattern**: Custom commands encapsulate page interactions
2. **Data-driven Testing**: Using dynamic data for user registration
3. **Proper Waits**: Using Cypress's automatic waiting with explicit waits where needed
4. **Error Handling**: Global exception handling for uncaught errors
5. **Cleanup**: Clearing cookies and localStorage before each test
6. **Descriptive Tests**: Clear test descriptions and assertions

## Running Tests in CI

For CI/CD pipelines, use:
```bash
npm run cypress:run:headless
```

## Viewing Test Results

After running tests, you can view:
- Videos: `cypress/videos/`
- Screenshots: `cypress/screenshots/`
- Reports: Console output and HTML reports (if configured)

## Troubleshooting

1. **Tests fail due to network issues**: Check internet connection and site availability
2. **Element not found**: Use Cypress Test Runner to inspect selectors
3. **Timeout issues**: Increase timeout values in cypress.config.js if needed

## Contributing

1. Add new test files in `cypress/e2e/`
2. Follow naming convention: `*.cy.js`
3. Use descriptive test names
4. Add custom commands for reusable actions
5. Update this README with new test coverage
