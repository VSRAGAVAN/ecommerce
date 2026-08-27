import { Product } from '@/lib/products';

export function formatCurrency(amount: number) {
  return `₹${amount.toFixed(0)}`;
}

export function getWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/916369948660?text=${encoded}`;
}

export function getProductBySlug(slug: string) {
  const products = require('./products').products as Product[];
  return products.find((product) => product.slug === slug);
}

export function calculateGst(amount: number) {
  return amount * 0.18;
}

export function filterProducts(products: Product[], query: string, category?: string, minPrice?: number, maxPrice?: number) {
  return products.filter((product) => {
    const matchesQuery = query ? product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase()) : true;
    const matchesCategory = category ? product.category === category : true;
    const matchesPrice = (minPrice ?? 0) <= product.price && product.price <= (maxPrice ?? Infinity);
    return matchesQuery && matchesCategory && matchesPrice;
  });
}
