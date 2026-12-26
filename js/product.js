const product = findProduct(new URLSearchParams(location.search).get('id'));

if (product) {
  document.title = `${product.name} | Rymo`;
  document.getElementById('product').hidden = false;
  document.getElementById('image').src = productImage(product);
  document.getElementById('image').alt = product.name;
  document.getElementById('name').textContent = product.name;
  document.getElementById('price').textContent = formatPrice(product.price);
  document.getElementById('description').textContent = product.description;
  const category = document.getElementById('category');
  category.textContent = CATEGORIES[product.category];
  category.href = `shop.html?category=${product.category}`;

  const sizes = document.getElementById('sizes');
  sizes.hidden = product.sizes.length === 0;
  sizes.insertAdjacentHTML('beforeend', product.sizes.map((size) => `
    <label class="size"><input type="radio" name="size" value="${size}" required><span>${size}</span></label>`).join(''));

  document.getElementById('related').innerHTML = PRODUCTS
    .filter((other) => other.category === product.category && other !== product).map(productCard).join('');

  document.getElementById('add-form').addEventListener('submit', (event) => {
    event.preventDefault(); // The browser has already checked that a size is chosen
    const data = new FormData(event.target);
    saveCart(addLine(loadCart(), product.id, data.get('size') ?? '', data.get('quantity')));
    document.getElementById('added').innerHTML = `Added to your cart. <a href="cart.html">View cart</a>`;
  });
} else {
  document.getElementById('missing').hidden = false;
}
