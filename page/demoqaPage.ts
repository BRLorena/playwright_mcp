import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class DemoQaPage extends BasePage {
  readonly widgetsCard: Locator;
  readonly interactionsCard: Locator;
  readonly elementsCard: Locator;

  // Example selectors for demoqa practice pages
  readonly practiceFormLink: Locator;
  readonly textBoxLink: Locator;
  readonly checkBoxLink: Locator;

  constructor(page: Page) {
    super(page);
    this.widgetsCard = page.locator('div.card-body >> text=Widgets');
    this.interactionsCard = page.locator('div.card-body >> text=Interactions');
    this.elementsCard = page.locator('div.card-body >> text=Elements');

    this.practiceFormLink = page.locator('text=Practice Form');
    this.textBoxLink = page.locator('text=Text Box');
    this.checkBoxLink = page.locator('text=Check Box');
  }

  async navigateToPage() {
    await this.goto('https://demoqa.com/');
  }

  async openElements() {
    await this.clickElement(this.elementsCard);
  }

  async openWidgets() {
    await this.clickElement(this.widgetsCard);
  }

  async openInteractions() {
    await this.clickElement(this.interactionsCard);
  }

  // High-level behavior: navigate to Text Box and submit the form, returning the output values
  async submitTextBox(url: string, data: { name: string; email: string; currentAddress: string; permanentAddress: string }) {
    await this.goto(url);
    await this.openElements();
    await this.clickElement(this.page.locator('text=Text Box'));

    await this.fillInput(this.page.locator('#userName'), data.name);
    await this.fillInput(this.page.locator('#userEmail'), data.email);
    await this.fillInput(this.page.locator('#currentAddress'), data.currentAddress);
    await this.fillInput(this.page.locator('#permanentAddress'), data.permanentAddress);
    await this.clickElement(this.page.locator('#submit'));

    // return the visible results
    const nameText = await this.getTextContent(this.page.locator('#name'));
    const emailText = await this.getTextContent(this.page.locator('#email'));
    return { nameText: nameText || '', emailText: emailText || '' };
  }

  // High-level behavior: navigate to Check Box and select the Home node, returning the result text
  async selectHomeCheckbox(url: string) {
    await this.goto(url);
    await this.openElements();
    await this.clickElement(this.page.locator('text=Check Box'));

    await this.clickElement(this.page.locator('button[title="Expand all"]'));
    // Click the label to toggle the checkbox
    await this.clickElement(this.page.locator('label[for="tree-node-home"]'));

    const resultText = await this.getTextContent(this.page.locator('.display-result'));
    return resultText || '';
  }
}
