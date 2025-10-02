import { test, expect } from '../hook/hook';
import { DemoQaPage } from '../page/demoqaPage';
import { loadEnv, uniqueSuffix } from '../utils/testUtils';

// load environment variables from .env (if present)
loadEnv();

const BASE_URL = process.env.BASE_URL || 'https://demoqa.com/';

test.describe('DemoQA - basic flows', () => {
  test('Scenario 1 - Fill TextBox and verify result', async ({ page }) => {
    const demo = new DemoQaPage(page);
    const data = {
      name: 'Playwright User',
      email: 'playwright@example.com',
      currentAddress: '123 Playwright St',
      permanentAddress: '456 Automation Ave',
    };

    // Behavior: submit the Text Box form and assert on visible output
    const result = await demo.submitTextBox(BASE_URL, data);
    await expect(result.nameText).toContain(data.name);
    await expect(result.emailText).toContain(data.email);
  });

  test('Scenario 2 - Check Box selection', async ({ page }) => {
    const demo = new DemoQaPage(page);
    // Behavior: select Home checkbox and assert that the result contains 'home'
    const resultText = await demo.selectHomeCheckbox(BASE_URL);
    await expect(resultText.toLowerCase()).toContain('home');
  });
});
