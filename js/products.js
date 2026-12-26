// Every product in the shop. Prices are in cents, so 6900 means $69.00.
// To add a product, add an entry here and a picture named images/products/<id>.svg.
const SHOE_SIZES = ['39', '40', '41', '42', '43', '44'];
const CLOTHES_SIZES = ['S', 'M', 'L', 'XL'];

const CATEGORIES = { shoes: 'Shoes', women: 'Women', men: 'Men', watches: 'Watches' };

const PRODUCTS = [
  { id: 'court-sneakers', name: 'Court Sneakers', category: 'shoes', price: 6900, sizes: SHOE_SIZES, featured: true,
    description: 'White low-top sneakers with coral panels and a flat rubber sole. Easy to wear with jeans or shorts.' },
  { id: 'road-running-shoes', name: 'Road Running Shoes', category: 'shoes', price: 9200, sizes: SHOE_SIZES, featured: true,
    description: 'Light running shoes with a thick, curved sole that softens each step on hard roads.' },
  { id: 'lace-up-boots', name: 'Lace-Up Boots', category: 'shoes', price: 12900, sizes: SHOE_SIZES,
    description: 'Ankle boots with a reinforced toe and heel and a deep-grip sole for wet days.' },
  { id: 'leather-loafers', name: 'Leather Loafers', category: 'shoes', price: 8400, sizes: SHOE_SIZES,
    description: 'Dark brown slip-on loafers with a low heel. Smart enough for the office.' },
  { id: 'dot-dress', name: 'Polka Dot Dress', category: 'women', price: 5900, sizes: CLOTHES_SIZES, featured: true,
    description: 'A sleeveless red dress with white dots, a fitted waist and a full skirt.' },
  { id: 'linen-dress', name: 'Yellow Linen Dress', category: 'women', price: 6400, sizes: CLOTHES_SIZES,
    description: 'A short-sleeved dress in washed linen that stays cool in summer.' },
  { id: 'stripe-shirt-dress', name: 'Striped Dress', category: 'women', price: 5400, sizes: CLOTHES_SIZES,
    description: 'Blue and white stripes with a coral belt. Soft cotton, machine washable.' },
  { id: 'wide-leg-jumpsuit', name: 'Wide-Leg Jumpsuit', category: 'women', price: 7800, sizes: CLOTHES_SIZES, featured: true,
    description: 'A one-piece with a V-neck, wide legs and a tie belt you can remove.' },
  { id: 'stripe-tshirt', name: 'Striped T-Shirt', category: 'men', price: 2400, sizes: CLOTHES_SIZES, featured: true,
    description: 'A regular-fit cotton T-shirt with navy stripes and a white collar band.' },
  { id: 'check-shirt', name: 'Checked Shirt', category: 'men', price: 3900, sizes: CLOTHES_SIZES,
    description: 'A short-sleeved shirt in a warm check with one chest pocket.' },
  { id: 'pullover-hoodie', name: 'Pullover Hoodie', category: 'men', price: 4900, sizes: CLOTHES_SIZES, featured: true,
    description: 'A soft, brushed hoodie in green with a front pocket and ribbed cuffs.' },
  { id: 'denim-jacket', name: 'Denim Jacket', category: 'men', price: 8900, sizes: CLOTHES_SIZES,
    description: 'A classic blue denim jacket with four pockets. It fades and softens with wear.' },
  { id: 'classic-watch', name: 'Classic Watch', category: 'watches', price: 11900, sizes: [], featured: true,
    description: 'A gold-tone case, a cream dial and a brown strap.' },
  { id: 'chronograph-watch', name: 'Chronograph Watch', category: 'watches', price: 15900, sizes: [],
    description: 'Three small dials and a stopwatch on a navy strap.' },
  { id: 'minimal-watch', name: 'Rose Watch', category: 'watches', price: 8900, sizes: [],
    description: 'A plain white dial on a rose strap.' },
  { id: 'digital-watch', name: 'Digital Watch', category: 'watches', price: 4500, sizes: [], featured: true,
    description: 'A square digital watch with large numbers and a black strap.' },
];

const findProduct = (id) => PRODUCTS.find((product) => product.id === id);

if (typeof module !== 'undefined') module.exports = { PRODUCTS, CATEGORIES, findProduct };
