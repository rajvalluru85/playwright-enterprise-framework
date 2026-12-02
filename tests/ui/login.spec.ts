import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures';

// These tests exercise login itself, so they start unauthenticated.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user lands on the product list', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked-out user sees an explicit error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut);
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login({ username: users.standard.username, password: 'wrong' });
    await expect(loginPage.errorMessage).toContainText('do not match');
  });
});
