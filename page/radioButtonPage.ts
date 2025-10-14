import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class RadioButtonPage extends BasePage {
  readonly yesRadioButton: Locator;
  readonly impressiveRadioButton: Locator;
  readonly noRadioButton: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    super(page);
    this.yesRadioButton = page.getByText('Yes');
    this.impressiveRadioButton = page.getByText('Impressive');
    this.noRadioButton = page.getByText('No');
    this.resultText = page.locator('.text-success');
  }

  async navigateToPage() {
    await this.goto('https://demoqa.com/radio-button');
  }

  async selectYes() {
    await this.clickElement(this.yesRadioButton);
  }

  async selectImpressive() {
    await this.clickElement(this.impressiveRadioButton);
  }

  async verifySelection(selection: string) {
    await this.verifyTextVisible(`You have selected ${selection}`);
  }

  async testRadioButtonSelection() {
    await this.navigateToPage();
    
    // Test Yes selection
    await this.selectYes();
    await this.verifySelection('Yes');
    
    // Test Impressive selection
    await this.selectImpressive();
    await this.verifySelection('Impressive');
  }
}