const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { PRODUCTS, CATEGORIES } = require('../js/products.js');
const { addLine, setQuantity, removeLine, countItems, isCoupon, getTotals, readCart, formatPrice } = require('../js/cart.js');

const line = (id, size, quantity) => ({ id, size, quantity });

test('the same product and size share one line', () => {
  let cart = addLine([], 'stripe-tshirt', 'M', 1);
  cart = addLine(cart, 'stripe-tshirt', 'M', '2');
  cart = addLine(cart, 'stripe-tshirt', 'L', 1);
  assert.deepEqual(cart, [line('stripe-tshirt', 'M', 3), line('stripe-tshirt', 'L', 1)]);
  assert.equal(countItems(cart), 4);
});

test('quantity stays between 1 and 10', () => {
  const cart = [line('stripe-tshirt', 'M', 9)];
  assert.equal(addLine(cart, 'stripe-tshirt', 'M', 5)[0].quantity, 10);
  for (const [typed, expected] of [['0', 1], ['-3', 1], ['', 1], ['abc', 1], ['2.7', 2], ['999', 10]]) {
    assert.equal(setQuantity(cart, 'stripe-tshirt', 'M', typed)[0].quantity, expected);
  }
});

test('removing one size keeps the other', () => {
  const cart = [line('stripe-tshirt', 'M', 1), line('stripe-tshirt', 'L', 1)];
  assert.deepEqual(removeLine(cart, 'stripe-tshirt', 'M'), [line('stripe-tshirt', 'L', 1)]);
});

test('shipping costs $5 until the order reaches $100', () => {
  assert.deepEqual(getTotals([line('stripe-tshirt', 'M', 3)], PRODUCTS), { subtotal: 7200, discount: 0, shipping: 500, total: 7700 });
  assert.equal(getTotals([line('stripe-tshirt', 'M', 5)], PRODUCTS).shipping, 0);
  assert.equal(getTotals([], PRODUCTS).total, 0);
});

test('a coupon takes 10% off, and free shipping looks at the price after it', () => {
  const cart = [line('stripe-tshirt', 'M', 1), line('linen-dress', 'S', 1), line('stripe-tshirt', 'L', 1)]; // $112.00
  assert.deepEqual(getTotals(cart, PRODUCTS, ' welcome10 '), { subtotal: 11200, discount: 1120, shipping: 0, total: 10080 });
  assert.equal(getTotals([line('lace-up-boots', '42', 1)], PRODUCTS, 'NOPE').discount, 0);
  const near = [line('classic-watch', '', 1)]; // $119.00 becomes $107.10
  assert.equal(getTotals(near, PRODUCTS, 'WELCOME10').total, 10710);
  const under = [line('stripe-tshirt', 'M', 1), line('wide-leg-jumpsuit', 'M', 1)]; // $102.00 becomes $91.80
  assert.equal(getTotals(under, PRODUCTS, 'WELCOME10').shipping, 500);
  assert.equal(isCoupon('toString'), false);
});

test('damaged or outdated saved carts are cleaned', () => {
  assert.deepEqual(readCart(null, PRODUCTS), []);
  assert.deepEqual(readCart('{broken', PRODUCTS), []);
  assert.deepEqual(readCart('{"id":1}', PRODUCTS), []);
  const saved = [null, line('gone', 'M', 1), line('stripe-tshirt', '99', 1), line('classic-watch', '', 500)];
  assert.deepEqual(readCart(JSON.stringify(saved), PRODUCTS), [line('classic-watch', '', 10)]);
});

test('every product is complete and has a picture', () => {
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
  for (const product of PRODUCTS) {
    assert.ok(product.name && product.description && CATEGORIES[product.category], product.id);
    assert.ok(Number.isInteger(product.price) && product.price > 0, product.id);
    assert.ok(fs.existsSync(`${__dirname}/../images/products/${product.id}.svg`), product.id);
  }
});

test('prices are shown with two decimals', () => assert.equal(formatPrice(2450), '$24.50'));
