// The cart rules. These functions do not touch the page, so tests/cart.test.js can check them.
// A cart is a list of lines: { id: 'court-sneakers', size: '42', quantity: 1 }
const CART_KEY = 'rymo-cart';
const MAX_QUANTITY = 10;
const FREE_SHIPPING_FROM = 10000; // $100.00
const SHIPPING = 500; // $5.00
const COUPONS = { WELCOME10: 10 }; // Code: percent off

const isSameLine = (line, id, size) => line.id === id && line.size === size;

function limitQuantity(value) {
  const quantity = Math.floor(Number(value));
  return Math.min(Math.max(quantity || 1, 1), MAX_QUANTITY);
}

function addLine(cart, id, size, quantity) {
  const existing = cart.find((line) => isSameLine(line, id, size));
  if (!existing) return [...cart, { id, size, quantity: limitQuantity(quantity) }];
  return setQuantity(cart, id, size, existing.quantity + limitQuantity(quantity));
}

function setQuantity(cart, id, size, quantity) {
  return cart.map((line) => (isSameLine(line, id, size) ? { ...line, quantity: limitQuantity(quantity) } : line));
}

function removeLine(cart, id, size) {
  return cart.filter((line) => !isSameLine(line, id, size));
}

const countItems = (cart) => cart.reduce((sum, line) => sum + line.quantity, 0);

const cleanCoupon = (code) => String(code ?? '').trim().toUpperCase();
const isCoupon = (code) => Object.hasOwn(COUPONS, cleanCoupon(code));

function getTotals(cart, products, coupon) {
  const subtotal = cart.reduce((sum, line) => sum + products.find((p) => p.id === line.id).price * line.quantity, 0);
  const discount = isCoupon(coupon) ? Math.round((subtotal * COUPONS[cleanCoupon(coupon)]) / 100) : 0;
  const shipping = cart.length === 0 || subtotal - discount >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}

// Saved data can be old or damaged, so keep only lines that still match a product and one of its sizes.
function readCart(text, products) {
  let saved;
  try { saved = JSON.parse(text); } catch { return []; }
  if (!Array.isArray(saved)) return [];
  return saved
    .filter((line) => {
      const product = products.find((p) => p.id === line?.id);
      return product && (product.sizes.length ? product.sizes.includes(line.size) : line.size === '');
    })
    .map(({ id, size, quantity }) => ({ id, size, quantity: limitQuantity(quantity) }));
}

const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;

if (typeof module !== 'undefined') {
  module.exports = { addLine, setQuantity, removeLine, countItems, isCoupon, getTotals, readCart, formatPrice };
}
