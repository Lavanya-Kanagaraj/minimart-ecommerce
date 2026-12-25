export const CATEGORIES = [
  {
    name: 'Electronics',
    description: 'Thoughtful audio and everyday tech designed to sound and feel great.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Fashion',
    description: 'Timeless wardrobe staples crafted for comfort and daily wear.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Home & Living',
    description: 'Warm, tactile pieces that bring calm and character to your space.',
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Accessories',
    description: 'Dependable carry-alls and minimalist essentials for wherever you go.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  },
]

export const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2499,
    category: 'Electronics',
    reviews: 25,
    badge: 'BESTSELLER',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description:
      'Crisp, balanced wireless audio with plush memory-foam earcups, 30-hour battery life, and effortless Bluetooth pairing for focus or travel.',
  },
  {
    id: 2,
    name: 'Essential Knit Sweater',
    price: 1499,
    category: 'Fashion',
    reviews: 32,
    badge: 'NEW ARRIVAL',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    description:
      'Soft, breathable cotton-blend knit with a relaxed drape and ribbed cuffs. Easy to layer through every season.',
  },
  {
    id: 3,
    name: 'Everyday Backpack',
    price: 1299,
    category: 'Accessories',
    reviews: 39,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description:
      'Water-resistant canvas backpack with a padded 15-inch laptop sleeve, hidden quick-access pocket, and ergonomic shoulder straps.',
  },
  {
    id: 4,
    name: 'Ceramic Accent Vase',
    price: 699,
    category: 'Home & Living',
    reviews: 46,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80',
    description:
      'Matte stoneware vase with a subtle speckled glaze. Sized for dried botanicals or fresh stems on a shelf or dining table.',
  },
  {
    id: 5,
    name: 'Classic White Sneakers',
    price: 1999,
    category: 'Fashion',
    reviews: 53,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    description:
      'Clean low-top silhouette with cushioned insoles and a durable rubber cupsole. Pairs effortlessly with denim, chinos, or dresses.',
  },
  {
    id: 6,
    name: 'Minimalist Watch',
    price: 3299,
    category: 'Accessories',
    reviews: 60,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description:
      'Slim brushed-steel case with an uncluttered dial, sapphire-coated mineral glass, and a supple vegetable-tanned leather strap.',
  },
  {
    id: 7,
    name: 'Insulated Water Bottle',
    price: 599,
    category: 'Home & Living',
    reviews: 67,
    badge: 'NEW ARRIVAL',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description:
      'Double-wall vacuum-insulated stainless steel bottle that keeps drinks cold for 24 hours or hot for 12, finished in a tactile matte coat.',
  },
  {
    id: 8,
    name: 'Portable Bluetooth Speaker',
    price: 1199,
    category: 'Electronics',
    reviews: 74,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    description:
      'Compact 360-degree speaker with rich bass, splash-resistant fabric grille, and 12-hour playtime for any room or weekend trip.',
  },
]

export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}
