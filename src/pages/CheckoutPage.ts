import type { Locator, Page } from '@playwright/test';
import type { CustomerInfo } from '../data/checkout';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';
  readonly confirmation: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmation = page.getByTestId('complete-header');
  }

  async fillCustomerInfo({ firstName, lastName, postalCode }: CustomerInfo): Promise<void> {
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
    await this.page.getByTestId('continue').click();
  }

  async finish(): Promise<void> {
    await this.page.getByTestId('finish').click();
  }
}
