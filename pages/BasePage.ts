import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async assertUrlContains(partial: string) {
    await expect(this.page).toHaveURL(new RegExp(partial));
  }
}
