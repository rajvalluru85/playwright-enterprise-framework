import { AUTH_FILE } from '../src/config/env';
import { users } from '../src/data/users';
import { expect, test as setup } from '../src/fixtures';

setup('authenticate standard user', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard);
  await expect(inventoryPage.title).toHaveText('Products');
  await page.context().storageState({ path: AUTH_FILE });
});
