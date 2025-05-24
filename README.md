# Playwright with Cucumber Test Automation

This project demonstrates a test automation framework using Playwright with Cucumber.js for BDD-style testing.

## Project Structure

```
├── features
│   └── clients.feature           # Cucumber feature files for client management
├── src
│   ├── pages
│   │   ├── basePage.ts           # Base page with common functionality
│   │   ├── clientDetailPage.ts   # Client detail page interactions
│   │   ├── clientPage.ts         # Client management page interactions
│   │   ├── loginPage.ts          # Login page interactions
│   │   └── mainMenu.ts           # Main menu navigation
│   └── utils
│       ├── apiHelper.ts          # Helper functions for API and GraphQL requests
│       ├── fakeData.ts           # Utilities for generating test data
│       └── types.ts              # TypeScript type definitions
├── step_definitions
│   ├── clientSteps.ts            # Step definitions for client features
│   └── loginSteps.ts             # Step definitions for authentication
├── support
│   ├── hooks.ts                  # Before and After hooks
│   └── world.ts                  # Custom World implementation
├── reports
│   └── cucumber-report.html      # Generated HTML test report
├── cucumber.js                   # Cucumber configuration
├── package.json                  # Project dependencies
└── tsconfig.json                 # TypeScript configuration
```

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Pre-Installation

Before installing dependencies, you need to create a `.env` file in the project root directory with the following required environment variables:

```bash
# Base URL for the application
BASE_URL=https://feat-qa-interview.pageai-web-app.pages.dev
BASE_API_URL=https://api.pageai-test.co

# Login credentials
USERNAME=your_username
PASSWORD=your_password
```

Replace the placeholder values with your actual testing environment details. These environment variables are used for authentication and navigation in the tests.

## Installation

```bash
# Install dependencies
npm install

# Install browsers for Playwright
npx playwright install
```

## Running Tests

```bash
# Run Cucumber tests
npm test

# Run tests with HTML report
npm run test:ui
```

### Test Types

1. **Cucumber + Playwright Tests** - BDD-style tests for client management using feature files and step definitions

## Reports

After running `npm run test:ui`, an HTML report will be generated as `reports/cucumber-report.html` in the project root.

## API Testing with GraphQL

This framework supports API testing using GraphQL queries and mutations through the `apiHelper.ts` utility. GraphQL provides a more efficient way to request exactly the data you need from the API.
1=`For example, in this test suite we use GraphQL to create clients and archive clients.

## Adding New Tests

1. Create a new feature file in the `features` directory
2. Create step definitions in the `step_definitions` directory
3. Create page objects in `src/pages` as needed

## Integrating New Page Objects

When you create a new page object class in the `src/pages` directory, you need to integrate it with the Custom World to make it available in your step definitions:

1. Import the new page class in the `support/world.ts` file:
   ```typescript
   import { NewPage } from "../src/pages/newPage";
   ```

2. Add the page property to the CustomWorld interface:
   ```typescript
   export interface CustomWorld extends World {
     // ...existing properties...
     newPage: NewPage | null;
   }
   ```

3. Initialize the property in the PlaywrightWorld class:
   ```typescript
   export class PlaywrightWorld extends World implements CustomWorld {
     // ...existing properties...
     newPage: NewPage | null = null;
     
     async setup() {
       // ...existing setup code...
       this.newPage = new NewPage(this.page);
     }
   }
   ```

4. You can now access the page object in your step definitions using `this.world.newPage`.
