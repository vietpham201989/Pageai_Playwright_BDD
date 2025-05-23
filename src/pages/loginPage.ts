import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { LoginPageLocators } from 'src/utils/types';


export class LoginPage extends BasePage {

  elements: LoginPageLocators

  constructor(page: Page) {
    super(page);
    this.elements = {
      emailInput: this.page.locator(`#username`),
      passwordInput: this.page.locator(`#password`),
      continueButton: this.page.locator(`//button[@type="submit" and text()="Continue"]`),
    }
  }

  async fillEmail(email: string) {
    await this.waitForSelector(this.elements.emailInput);
    await this.fill(this.elements.emailInput, email);
    return this;
  }

  async fillPassword(password: string) {
    await this.waitForSelector(this.elements.passwordInput);
    await this.fill(this.elements.passwordInput, password);
    return this;
  }

  async clickContinue() {
    await this.waitForSelector(this.elements.continueButton);
    await this.click(this.elements.continueButton);
    return this;
  }
}