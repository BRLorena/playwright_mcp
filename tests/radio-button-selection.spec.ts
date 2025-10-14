// spec: tests/specs/demoqa-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { RadioButtonPage } from '../page/radioButtonPage';

test.describe('Elements Section', () => {
  test('Radio Button Selection', async ({ page }) => {
    const radioButtonPage = new RadioButtonPage(page);
    
    await radioButtonPage.testRadioButtonSelection();
  });
});