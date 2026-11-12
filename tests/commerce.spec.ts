import { test } from '../fixtures/test.fixture';
import { productSearchCases } from '../testdata/products';
import { createUser } from '../testdata/users';

test('customer searches, adds a product to the cart, and removes it', async ({
  productsPage,
  cartPage,
}) => {
  await productsPage.open();
  for (const searchCase of productSearchCases) {
    await productsPage.search(searchCase.query);
    await productsPage.expectProduct(searchCase.expectedName);
  }
  await productsPage.search('Blue Top');
  await productsPage.addProductToCart('Blue Top');
  await productsPage.viewCartFromConfirmation();
  await cartPage.expectProduct('Blue Top');
  await cartPage.removeFirstProduct();
});

test('registered customer checks out and places an order', async ({
  homePage,
  authPage,
  productsPage,
  cartPage,
  checkoutPage,
}) => {
  const user = createUser();
  await homePage.open();
  await homePage.openLogin();
  await authPage.signUp(user);
  await homePage.openProducts();
  await productsPage.addFirstProductToCart();
  await productsPage.viewCartFromConfirmation();
  await cartPage.expectProduct('Blue Top');
  await cartPage.proceedToCheckout();
  await checkoutPage.expectDeliveryAddress();
  await checkoutPage.placeOrder();
});
