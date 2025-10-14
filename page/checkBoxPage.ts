import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class CheckBoxPage extends BasePage {
  readonly expandToggle: Locator;
  readonly desktopCheckbox: Locator;
  readonly resultDisplay: Locator;

  constructor(page: Page) {
    super(page);
    this.expandToggle = page.getByRole('button', { name: 'Toggle' });
    this.desktopCheckbox = page.locator('label').filter({ hasText: 'Desktop' });
    this.resultDisplay = page.locator('#result');
  }

  async navigateToPage() {
    await this.goto('https://demoqa.com/checkbox');
  }

  async expandHomeNode() {
    await this.clickElement(this.expandToggle);
  }

  async selectDesktopCheckbox() {
    await this.clickElement(this.desktopCheckbox);
  }

  async verifyDesktopSelection() {
    // Use specific locator within the result display to avoid strict mode violation
    await this.verifyElementVisible(this.page.locator('#result .text-success', { hasText: 'desktop' }));
  }

  async testCheckboxSelection() {
    await this.navigateToPage();
    await this.expandHomeNode();
    await this.selectDesktopCheckbox();
    await this.verifyDesktopSelection();
  }
}