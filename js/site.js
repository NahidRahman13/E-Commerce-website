// Shared by every page: the menu, the footer, the cart storage and the product cards.
const page = document.body.dataset.page;
const COUPON_KEY = 'rymo-coupon';

const loadCart = () => readCart(localStorage.getItem(CART_KEY), PRODUCTS);

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  showCartCount();
}

function showCartCount() {
  const count = countItems(loadCart());
  const link = document.getElementById('cart-link');
  link.setAttribute('aria-label', `Cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  const badge = document.getElementById('cart-count');
  badge.textContent = count;
  badge.hidden = count === 0;
}

const productLink = (product) => `product.html?id=${product.id}`;
const productImage = (product) => `images/products/${product.id}.svg`;

const productCard = (product) => `
  <div class="col-6 col-lg-3">
    <a class="product" href="${productLink(product)}">
      <img src="${productImage(product)}" alt="" width="400" height="480">
      <span class="product-name">${product.name}</span>
      <span class="product-category">${CATEGORIES[product.category]}</span>
      <span class="product-price">${formatPrice(product.price)}</span>
    </a>
  </div>`;

const menu = [['index', 'Home'], ['shop', 'Shop'], ['blog', 'Blog'], ['about', 'About'], ['contact', 'Contact']];

document.getElementById('site-header').innerHTML = `
  <nav class="navbar navbar-expand-lg fixed-top bg-white" aria-label="Main">
    <div class="container">
      <a class="logo" href="index.html">rymo</a>
      <a id="cart-link" class="cart-link order-lg-2 ms-auto ms-lg-3" href="cart.html" ${page === 'cart' ? 'aria-current="page"' : ''}>
        <i class="bi bi-bag" aria-hidden="true"></i><span id="cart-count" class="cart-count" hidden></span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
        aria-controls="menu" aria-expanded="false" aria-label="Menu"><i class="bi bi-list" aria-hidden="true"></i></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav ms-auto">
          ${menu.map(([id, label]) => `<li class="nav-item">
            <a class="nav-link ${page === id ? 'active' : ''}" ${page === id ? 'aria-current="page"' : ''} href="${id}.html">${label}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  </nav>`;

document.getElementById('site-footer').innerHTML = `
  <div class="container">
    <div class="row gy-4">
      <div class="col-lg-5">
        <a class="logo" href="index.html">rymo</a>
        <p>Shoes, clothes and watches for every day. This is a demo shop: nothing is sold here and no order is sent.</p>
      </div>
      <div class="col-6 col-lg-3">
        <h2>Shop</h2>
        <ul>${Object.entries(CATEGORIES).map(([id, name]) => `<li><a href="shop.html?category=${id}">${name}</a></li>`).join('')}</ul>
      </div>
      <div class="col-6 col-lg-4">
        <h2>Contact</h2>
        <ul><li>123 Street Name, City</li><li>hello@example.com</li></ul>
      </div>
    </div>
  </div>`;

showCartCount();
window.addEventListener('storage', showCartCount); // Another tab changed the cart
