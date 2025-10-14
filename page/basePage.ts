import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string) {
    await this.page.goto(url);
  }

  /**
   * Wait for an element to be visible
   */
  async waitForElement(locator: Locator, timeout = 5000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Fill a text input field
   */
  async fillInput(locator: Locator, text: string) {
    await locator.fill(text);
  }

  /**
   * Click on an element
   */
  async clickElement(locator: Locator) {
    await locator.click();
  }

  /**
   * Verify text is visible on the page
   */
  async verifyTextVisible(text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  /**
   * Verify element is visible
   */
  async verifyElementVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }

  /**
   * Get text content from an element
   */
  async getTextContent(locator: Locator): Promise<string> {
    return (await locator.textContent()) || '';
  }

  /**
   * Submit a form by clicking submit button
   */
  async submitForm(submitButton: Locator) {
    await this.clickElement(submitButton);
  }

  /**
   * Fill multiple form fields
   */
  async fillForm(fields: Array<{ locator: Locator; value: string }>) {
    for (const field of fields) {
      await this.fillInput(field.locator, field.value);
    }
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if element exists
   */
  async elementExists(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'attached', timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Abstract method to be implemented by child classes for navigation
   */
  abstract navigateToPage(): Promise<void>;
}