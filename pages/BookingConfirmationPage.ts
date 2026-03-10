import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class BookingConfirmationPage extends BasePage {
  readonly confirmationHeading: Locator;
  readonly scanName: Locator;
  readonly location: Locator;
  readonly dateTime: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationHeading = page.locator('h4.confirmation-msg__title', );
    this.scanName = page.getByTestId('confirmation-scan-name');
    this.location = page.getByTestId('confirmation-location');
    this.dateTime = page.getByTestId('confirmation-datetime');
  }

  async assertOnPage(confirmationMessage: string) {
    await expect(this.confirmationHeading).toContainText(confirmationMessage);
  }

  async getSummary() {
    return {
      scanName: (await this.scanName.textContent())?.trim() || '',
      location: (await this.location.textContent())?.trim() || '',
      dateTime: (await this.dateTime.textContent())?.trim() || ''
    };
  }
}
