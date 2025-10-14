// spec: tests/specs/demoqa-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { TextBoxPage } from '../page/textBoxPage';

test.describe('Elements Section', () => {
  test('Text Box Functionality', async ({ page }) => {
    const textBoxPage = new TextBoxPage(page);
    
    const testData = {
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      currentAddress: '123 Main Street, City, State',
      permanentAddress: '456 Oak Avenue, City, State'
    };

    await textBoxPage.fillFormAndSubmit(testData);
  });
});