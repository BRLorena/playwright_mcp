// spec: tests/specs/demoqa-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { WebTablesPage } from '../page/webTablesPage';

test.describe('Elements Section', () => {
  test('Web Tables Operations', async ({ page }) => {
    const webTablesPage = new WebTablesPage(page);
    
    const userData = {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      age: '30',
      salary: '15000',
      department: 'Engineering'
    };

    await webTablesPage.addNewRecordAndEdit(userData, '25000');
  });
});