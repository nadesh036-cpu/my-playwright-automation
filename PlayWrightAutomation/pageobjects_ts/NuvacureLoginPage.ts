import { Page, Locator } from '@playwright/test';

export class NuvacureLoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly forgotLink: Locator;
  readonly toggleThemeButton: Locator;
  readonly passwordToggleButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.getByPlaceholder('user@nuvacure.health');
    this.password = page.getByPlaceholder('••••••••••');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgotLink = page.getByRole('link', { name: 'Forgot password?' });
    this.toggleThemeButton = page.getByRole('button', { name: 'Toggle theme' });
    this.passwordToggleButton = this.page.locator('button').filter({ has: this.page.locator('img') }).first();
  }

  async goto() {
    await this.page.goto('https://nuvacure.vercel.app/');
  }

  async fillEmail(email: string) {
    await this.email.fill(email);
  }

  async fillPassword(password: string) {
    await this.password.fill(password);
  }

  async login(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.loginButton.click();
  }

  async toggleTheme() {
    await this.toggleThemeButton.click();
  }

  async togglePasswordVisibility() {
    await this.passwordToggleButton.click();
  }

  async goToForgotPassword() {
    await this.forgotLink.click();
  }
}
