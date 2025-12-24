import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private page: Page;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private agentLoginLink: Locator;
    private bannerDescription: Locator;
    private closeBannerButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByTestId('usernameOrEmail');
        this.passwordInput = page.getByTestId('password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.agentLoginLink = page.getByTitle('Agent Login');
        this.bannerDescription = page.locator('#banner-description');
        this.closeBannerButton = page.getByRole('button', { name: 'close banner' });
    }

    async navigateToHomePage() {
        await this.page.goto('https://onereal.com/');
    }

    async navigateToLoginPage() {
        await this.page.goto('https://bolt.therealbrokerage.com/login');
    }

    async handleBanner() {
        await this.bannerDescription.click();
        await this.closeBannerButton.click();
    }

    async clickAgentLogin() {
        await this.agentLoginLink.click();
    }

    async login(username: string, password: string) {
        await this.usernameInput.click();
        await this.usernameInput.fill(username);
        await this.passwordInput.click();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}