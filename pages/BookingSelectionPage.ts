  import { Locator, Page, expect } from '@playwright/test';
  import { BasePage } from './BasePage';

  export class BookingSelectionPage extends BasePage {
    readonly mriScanWithSpine: Locator;
    readonly dobInput: Locator;
    readonly continueButton: Locator;
    readonly recommendedLocationSelect: Locator;
    readonly datePicker: Locator;
    readonly timeSlot: Locator;

    constructor(page: Page) {
      super(page);
      this.mriScanWithSpine = page.locator('li >> .generic,[class*="card"], div')
      .filter({ has: page.getByText('MRI Scan with Spine', { exact: true }) }).first();
      this.dobInput = page.locator('#dob');      
      this.continueButton = this.page.getByRole('button', { name: 'Continue' });
      this.recommendedLocationSelect = page.locator('.location-card').filter({ hasText: 'Recommended' }).first();
      this.datePicker = page.locator('.vuecal');
      this.timeSlot = page.getByTestId('time-slot');
    }

    async goto() {
      await this.page.goto('sign-up/select-plan');
    }

    async selectScan() {
      await this.dobInput.fill("01-01-2000");
      await this.page.waitForTimeout(200);
      await this.mriScanWithSpine.click();
      await this.page.waitForTimeout(200);
      await this.selectGender("Male");
      await this.page.waitForTimeout(200);
      await this.continueButton.click();
    }

    async selectGender(gender: string) {
      const genderSection = this.page.getByText('What was your sex at birth?').locator('..');
      await genderSection.getByRole('combobox').click();
      await this.page.getByRole('option', { name: new RegExp(`^${gender}\\b`, 'i') }).click();
    }
    
    async selectRecommendedLocation() {
      await this.recommendedLocationSelect.click();
    }

    async selectDate() {
      await this.datePicker.waitFor({ state: 'visible' });
      await this.page.locator('.vuecal__cell:not(.vuecal__cell--disabled) .vc-day-content').first().click();
    }

    async selectTimeSlot(slotLabel: string) {
      await this.page.getByRole('radio', { name: slotLabel }).click();
    }

    
    async selectFirstAvailableTimeSlot() {
      // Click first available time label (10:30 AM example)
      await this.page.locator('label:has(div.b3--bold)').filter({ hasText: /\d+:\d{2}\s*(AM|PM)/ }).first().click();
    }
      
    
    async captureSelectionSummary() {
      const location = await this.page.locator('.location-card__name').first().textContent();
      return { scanName: 'MRI Scan with Spine', location: location?.trim() || '' };
    }

    async continue() {
      await this.continueButton.click();
    }

    async assertOnPage() {
      await expect(this.page).not.toHaveURL(/join/, { timeout: 10_000 });
    }
  }
