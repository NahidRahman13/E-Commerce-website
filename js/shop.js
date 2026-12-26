// Search, filter and sort. The choices are kept in the address, so a link or a refresh shows the same products.
const params = new URLSearchParams(location.search);
const form = document.getElementById('filters');

form.elements.search.value = params.get('search') ?? '';
form.elements.category.value = Object.hasOwn(CATEGORIES, params.get('category') ?? '') ? params.get('category') : '';
form.elements.sort.value = ['low', 'high', 'name'].includes(params.get('sort')) ? params.get('sort') : '';

const sorters = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

function showProducts() {
  const search = form.elements.search.value.trim().toLowerCase();
  const category = form.elements.category.value;
  const sort = form.elements.sort.value;

  const found = PRODUCTS.filter((product) =>
    (!category || product.category === category) && `${product.name} ${CATEGORIES[product.category]}`.toLowerCase().includes(search));
  if (sort) found.sort(sorters[sort]);

  document.getElementById('products').innerHTML = found.map(productCard).join('');
  document.getElementById('count').textContent = found.length === 1 ? '1 product' : `${found.length} products`;
  document.getElementById('empty').hidden = found.length > 0;

  const query = new URLSearchParams(Object.entries({ search, category, sort }).filter(([, value]) => value)).toString();
  history.replaceState(null, '', query ? `?${query}` : location.pathname);
}

form.addEventListener('input', showProducts);
form.addEventListener('submit', (event) => event.preventDefault());
document.getElementById('clear').addEventListener('click', () => {
  form.elements.search.value = '';
  form.elements.category.value = '';
  showProducts();
  form.elements.search.focus();
});
showProducts();
