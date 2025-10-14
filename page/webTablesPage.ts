import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class WebTablesPage extends BasePage {
  readonly addButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly ageInput: Locator;
  readonly salaryInput: Locator;
  readonly departmentInput: Locator;
  readonly submitButton: Locator;
  readonly editRecord1Button: Locator;
  readonly dataTable: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.emailInput = page.getByRole('textbox', { name: 'name@example.com' });
    this.ageInput = page.getByRole('textbox', { name: 'Age' });
    this.salaryInput = page.getByRole('textbox', { name: 'Salary' });
    this.departmentInput = page.getByRole('textbox', { name: 'Department' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.editRecord1Button = page.locator('#edit-record-1');
    this.dataTable = page.locator('.rt-table');
  }

  async navigateToPage() {
    await this.goto('https://demoqa.com/webtables');
  }

  async openAddForm() {
    await this.clickElement(this.addButton);
  }

  async fillRegistrationForm(data: {
    firstName: string;
    lastName: string;
    email: string;
    age: string;
    salary: string;
    department: string;
  }) {
    const fields = [
      { locator: this.firstNameInput, value: data.firstName },
      { locator: this.lastNameInput, value: data.lastName },
      { locator: this.emailInput, value: data.email },
      { locator: this.ageInput, value: data.age },
      { locator: this.salaryInput, value: data.salary },
      { locator: this.departmentInput, value: data.department }
    ];
    await this.fillForm(fields);
  }

  async verifyRecordExists(firstName: string, department: string) {
    // Use more specific locators to target table cells and avoid strict mode violations
    await this.verifyElementVisible(this.dataTable.locator('.rt-td', { hasText: new RegExp(`^${firstName}$`) }).first());
    await this.verifyElementVisible(this.dataTable.locator('.rt-td', { hasText: new RegExp(`^${department}$`) }).first());
  }

  async editFirstRecord() {
    await this.clickElement(this.editRecord1Button);
  }

  async updateSalary(newSalary: string) {
    await this.fillInput(this.salaryInput, newSalary);
    await this.submitForm(this.submitButton);
  }

  async verifySalaryUpdate(salary: string) {
    // Use specific locator within table to verify salary
    await this.verifyElementVisible(this.dataTable.locator('.rt-td', { hasText: new RegExp(`^${salary}$`) }));
  }

  async addNewRecordAndEdit(userData: {
    firstName: string;
    lastName: string;
    email: string;
    age: string;
    salary: string;
    department: string;
  }, newSalary: string) {
    await this.navigateToPage();
    await this.openAddForm();
    await this.fillRegistrationForm(userData);
    await this.submitForm(this.submitButton);
    await this.verifyRecordExists(userData.firstName, userData.department);
    
    await this.editFirstRecord();
    await this.updateSalary(newSalary);
    await this.verifySalaryUpdate(newSalary);
  }
}