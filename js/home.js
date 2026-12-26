document.getElementById('featured').innerHTML = PRODUCTS.filter((product) => product.featured).map(productCard).join('');
