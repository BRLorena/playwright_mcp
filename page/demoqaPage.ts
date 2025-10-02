import { Page, Locator } from '@playwright/test';

export class DemoQaPage {
  readonly page: Page;
  readonly widgetsCard: Locator;
  readonly interactionsCard: Locator;
  readonly elementsCard: Locator;

  // Example selectors for demoqa practice pages
  readonly practiceFormLink: Locator;
  readonly textBoxLink: Locator;
  readonly checkBoxLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.widgetsCard = page.locator('div.card-body >> text=Widgets');
    this.interactionsCard = page.locator('div.card-body >> text=Interactions');
    this.elementsCard = page.locator('div.card-body >> text=Elements');

    this.practiceFormLink = page.locator('text=Practice Form');
    this.textBoxLink = page.locator('text=Text Box');
    this.checkBoxLink = page.locator('text=Check Box');
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async openElements() {
    await this.elementsCard.click();
  }

  async openWidgets() {
    await this.widgetsCard.click();
  }

  async openInteractions() {
    await this.interactionsCard.click();
  }

  // High-level behavior: navigate to Text Box and submit the form, returning the output values
  async submitTextBox(url: string, data: { name: string; email: string; currentAddress: string; permanentAddress: string }) {
    await this.page.goto(url);
    await this.openElements();
    await this.page.click('text=Text Box');

    await this.page.fill('#userName', data.name);
    await this.page.fill('#userEmail', data.email);
    await this.page.fill('#currentAddress', data.currentAddress);
    await this.page.fill('#permanentAddress', data.permanentAddress);
    await this.page.click('#submit');

    // return the visible results
    const nameText = await this.page.locator('#name').textContent();
    const emailText = await this.page.locator('#email').textContent();
    return { nameText: nameText || '', emailText: emailText || '' };
  }

  // High-level behavior: navigate to Check Box and select the Home node, returning the result text
  async selectHomeCheckbox(url: string) {
    await this.page.goto(url);
    await this.openElements();
    await this.page.click('text=Check Box');

    await this.page.click('button[title="Expand all"]');
    // Click the label to toggle the checkbox
    await this.page.click('label[for="tree-node-home"]');

    const resultText = await this.page.locator('.display-result').textContent();
    return resultText || '';
  }
}
