import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.only('Login to Real Brokerage', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    // Navigate to home page
    await loginPage.navigateToHomePage();
    
    // Handle the banner
    await loginPage.handleBanner();
    
    // Click on Agent Login
    await loginPage.clickAgentLogin();
    
    // Navigate to login page (this happens automatically after clicking agent login)
    await loginPage.navigateToLoginPage();
    
    // Perform login
    await loginPage.login('nadesh123', 'testing123');
});