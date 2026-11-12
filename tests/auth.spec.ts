import { test } from '../fixtures/test.fixture';
import { createUser } from '../testdata/users';

test('new customer can register and log out', async ({ homePage, authPage }) => {
  const user = createUser();
  await homePage.open();
  await homePage.openLogin();
  await authPage.signUp(user);

  await authPage.logout();
});

test('registered customer can log out and sign back in', async ({ homePage, authPage }) => {
  const user = createUser();
  await homePage.open();
  await homePage.openLogin();
  await authPage.signUp(user);
  await authPage.logout();
  await authPage.login(user);
  await authPage.logout();
});
