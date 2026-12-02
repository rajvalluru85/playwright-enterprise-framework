import { defaultCustomer } from '../../src/data/checkout';
import { expect, test } from '../../src/fixtures';

test('user can complete a purchase end to end', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await inventoryPage.goto();
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);

  await cartPage.checkout();
  await checkoutPage.fillCustomerInfo(defaultCustomer);
  await checkoutPage.finish();
  await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
});
