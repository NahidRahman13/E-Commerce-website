# Rymo: E-Commerce Website

A responsive online store for shoes, clothes and watches, written in plain HTML, CSS and JavaScript with Bootstrap 5. There is no backend and no build step.

![Home page with a large sneaker and the shop categories](docs/home.png)

## Features

- **Shop:** search, filter by category and sort. The choices are kept in the address, so a shared link shows the same products.
- **Product pages:** one page shows every product, with sizes, quantity and related products
- **Cart:** change quantities, remove items and use a coupon (`WELCOME10` takes 10% off). The cart is saved in the browser.
- **Checkout:** checks the form and shows an order confirmation
- **Mobile layout** and keyboard support on all pages

![Shop page with search, category filter and products](docs/shop.png)

## Run it

Download or clone the project and open `index.html` in a browser.

```
git clone https://github.com/NahidRahman13/E-Commerce-website.git
```

To run the tests of the cart rules, you need Node.js 20 or newer:

```
node --test
```

## Project structure

| Path | What it does |
|---|---|
| `js/products.js` | All products, prices and sizes |
| `js/cart.js` | Cart rules: quantities, coupon, shipping and totals |
| `js/site.js` | Menu, footer, cart storage and product cards, shared by every page |
| `js/home.js`, `shop.js`, `product.js`, `cart-page.js`, `contact.js` | The code of one page each |
| `tests/cart.test.js` | Tests for the cart rules and the product list |

To add a product, add an entry in `js/products.js` and a picture in `images/products/` with the same name as its `id`.

## Limitations

This is a demo. The products and prices are made up, the pictures are drawings, no payment is taken, and the order and contact forms do not send anything.

## License

[Apache 2.0](LICENSE)
