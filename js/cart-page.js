const byId = (id) => document.getElementById(id);
let coupon = localStorage.getItem(COUPON_KEY) ?? '';

function showCart() {
  const cart = loadCart();
  byId('cart').hidden = cart.length === 0;
  byId('empty').hidden = cart.length > 0;

  byId('lines').innerHTML = cart.map((line) => {
    const product = findProduct(line.id);
    const label = line.size ? `${product.name}, size ${line.size}` : product.name;
    return `
      <li class="line" data-id="${line.id}" data-size="${line.size}">
        <img src="${productImage(product)}" alt="" width="400" height="480">
        <div class="line-text">
          <a href="${productLink(product)}">${product.name}</a>
          <span>${line.size ? `Size ${line.size}, ` : ''}${formatPrice(product.price)} each</span>
          <button type="button" class="link-button" aria-label="Remove ${label}">Remove</button>
        </div>
        <input type="number" class="form-control" min="1" max="${MAX_QUANTITY}" value="${line.quantity}" aria-label="Quantity of ${label}">
        <strong>${formatPrice(product.price * line.quantity)}</strong>
      </li>`;
  }).join('');

  const totals = getTotals(cart, PRODUCTS, coupon);
  byId('subtotal').textContent = formatPrice(totals.subtotal);
  byId('discount').textContent = `-${formatPrice(totals.discount)}`;
  byId('discount-row').hidden = totals.discount === 0;
  byId('shipping').textContent = totals.shipping ? formatPrice(totals.shipping) : 'Free';
  byId('total').textContent = formatPrice(totals.total);
}

byId('lines').addEventListener('change', (event) => {
  const { id, size } = event.target.closest('.line').dataset;
  saveCart(setQuantity(loadCart(), id, size, event.target.value));
  showCart();
});

byId('lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const { id, size } = event.target.closest('.line').dataset;
  saveCart(removeLine(loadCart(), id, size));
  showCart();
  byId('title').focus(); // The button is gone, so give the keyboard a place to continue from
});

byId('coupon-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const code = event.target.elements.code.value;
  if (isCoupon(code)) {
    coupon = code;
    localStorage.setItem(COUPON_KEY, code);
    byId('coupon-message').textContent = 'Coupon added.';
  } else {
    byId('coupon-message').textContent = 'This coupon code does not exist. Check the spelling.';
  }
  showCart();
});

byId('checkout-form').addEventListener('submit', (event) => {
  event.preventDefault(); // The browser has already checked the required fields
  const { total } = getTotals(loadCart(), PRODUCTS, coupon);
  byId('order-name').textContent = event.target.elements.name.value.trim();
  byId('order-total').textContent = formatPrice(total);
  saveCart([]);
  localStorage.removeItem(COUPON_KEY);
  byId('cart-view').hidden = true;
  byId('done').hidden = false;
  byId('done-title').focus();
});

byId('coupon-form').elements.code.value = coupon;
window.addEventListener('storage', showCart);
showCart();
