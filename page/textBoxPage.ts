import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class TextBoxPage extends BasePage {
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly currentAddressInput: Locator;
  readonly permanentAddressInput: Locator;
  readonly submitButton: Locator;
  readonly outputSection: Locator;

  constructor(page: Page) {
    super(page);
    this.fullNameInput = page.getByRole('textbox', { name: 'Full Name' });
    this.emailInput = page.getByRole('textbox', { name: 'name@example.com' });
    this.currentAddressInput = page.getByRole('textbox', { name: 'Current Address' });
    this.permanentAddressInput = page.locator('#permanentAddress');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.outputSection = page.locator('#output');
  }

  async navigateToPage() {
    await this.goto('https://demoqa.com/text-box');
  }

  async fillTextBoxForm(data: {
    fullName: string;
    email: string;
    currentAddress: string;
    permanentAddress: string;
  }) {
    const fields = [
      { locator: this.fullNameInput, value: data.fullName },
      { locator: this.emailInput, value: data.email },
      { locator: this.currentAddressInput, value: data.currentAddress },
      { locator: this.permanentAddressInput, value: data.permanentAddress }
    ];
    await this.fillForm(fields);
  }

  async verifyOutput(data: {
    fullName: string;
    email: string;
    currentAddress: string;
    permanentAddress: string;
  }) {
    await this.verifyTextVisible(`Name:${data.fullName}`);
    await this.verifyTextVisible(`Email:${data.email}`);
    await this.verifyTextVisible(`Current Address :${data.currentAddress}`);
    await this.verifyTextVisible(`Permananet Address :${data.permanentAddress}`);
  }

  async fillFormAndSubmit(data: {
    fullName: string;
    email: string;
    currentAddress: string;
    permanentAddress: string;
  }) {
    await this.navigateToPage();
    await this.fillTextBoxForm(data);
    await this.submitForm(this.submitButton);
    await this.verifyOutput(data);
  }
}