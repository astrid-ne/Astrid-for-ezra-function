import { FrameLocator, Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentPage extends BasePage {
  readonly cardNumberInput: Locator;
  readonly expiryInput: Locator;
  readonly cvcInput: Locator;
  readonly cardholderNameInput: Locator;
  readonly payButton: Locator;
  readonly errorMessage: Locator;
  readonly amountLabel: Locator;
  readonly postalCodeInput: Locator;
    readonly stripeFrame: FrameLocator;

  
  constructor(page: Page) {
    super(page);
    this.stripeFrame = page.frameLocator('iframe').first();
    this.cardNumberInput = this.stripeFrame.locator('input[placeholder="1234 1234 1234 1234"], textbox[placeholder*="1234"]');
    this.expiryInput = this.stripeFrame.locator('input[placeholder="MM / YY"], textbox[placeholder*="MM / YY"]');
    this.cvcInput = this.stripeFrame.locator('input[placeholder="CVC"], textbox[placeholder*="CVC"]');
    this.postalCodeInput = this.stripeFrame.locator('input[placeholder="12345"], textbox[placeholder*="12345"]');
    this.amountLabel = page.locator('span.h4');  // Main page element
  }


  async assertAmount(expectedSubstring: string) {
    await expect(this.amountLabel).toContainText(expectedSubstring);
  }

  async payWithCard(cardNumber: string, expiry: string, cvc: string, postalCode: string) {
    await this.cardNumberInput.fill(cardNumber);
    await this.expiryInput.fill(expiry);
    await this.cvcInput.fill(cvc);
    await this.postalCodeInput.fill(postalCode);
  }
  async expectDeclineError() {
    await expect(this.errorMessage).toBeVisible();
  }
}
