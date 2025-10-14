// spec: tests/specs/demoqa-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { CheckBoxPage } from '../page/checkBoxPage';

test.describe('Elements Section', () => {
  test('Check Box Selection', async ({ page }) => {
    const checkBoxPage = new CheckBoxPage(page);
    
    await checkBoxPage.testCheckboxSelection();
  });
});