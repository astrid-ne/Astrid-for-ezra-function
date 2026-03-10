import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MemberSignupPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly phoneNumber: Locator;
  readonly submitButton: Locator;
  readonly agreementsButton: Locator;
  readonly acceptCookies: Locator;

  constructor(page: Page) {
    super(page);
    this.acceptCookies = page.getByRole('button', { name: /accept/i });
    this.firstName = page.locator('#firstName')
    this.lastName = page.locator('#lastName');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.phoneNumber = page.locator('#phoneNumber');
    this.agreementsButton = page.getByRole('button', { name: /I agree to Ezra's/i });    
    this.submitButton = page.locator('button[type="submit"]', { hasText: 'Submit' });
  }

  async goto() {
    await this.page.goto('/join/');
  }

  async signup(firstName: string, lastName: string, email: string, password: string, phoneNumber: string) {
    await this.acceptCookies.click();
  await this.page.waitForTimeout(300);  // Wait for cookies to process
  
  await this.firstName.type(firstName, { delay: 50 });  // Human-like typing
  await this.page.waitForTimeout(300);
  
  await this.lastName.type(lastName, { delay: 50 });
  await this.page.waitForTimeout(300);
  
  await this.emailInput.type(email, { delay: 50 });
  await this.page.waitForTimeout(300);
  
  await this.passwordInput.type(password, { delay: 50 });
  await this.page.waitForTimeout(300);
  
  await this.phoneNumber.type(phoneNumber, { delay: 50 });
  await this.page.waitForTimeout(500);  // Extra wait for phone auto-format
  
  await this.agreementsButton.click();
  await this.page.waitForTimeout(400);  // Wait for checkbox state change
  
  // Wait for form validation to pass
  await this.page.waitForTimeout(400);  // Wait for checkbox state change
  
  await this.submitButton.click()
}
}