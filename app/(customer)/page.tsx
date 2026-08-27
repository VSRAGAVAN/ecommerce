'use client';

import Hero from '@/components/Hero';
import Slider from '@/components/Slider';
import type { Product } from '@/lib/products';
import { products as defaultProducts } from '@/lib/products';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { useEffect, useMemo, useState } from 'react';

const storageKey = 'rara-admin-products';

function readProducts() {
  if (typeof window === 'undefined') return defaultProducts;
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved ? (JSON.parse(saved) as Product[]) : defaultProducts;
  } catch {
    return defaultProducts;
  }
}

const categories = [
  { name: 'T-Shirts', description: 'Custom fabric prints', slug: 'tshirts' },
  { name: 'Mugs', description: 'Personalized coffee mugs', slug: 'mugs' },
  { name: 'Keychains', description: 'Photo & name keychains', slug: 'keychains' },
  { name: 'Visiting Cards', description: 'Premium business cards', slug: 'visiting-cards' },
  { name: 'ID Cards', description: 'Secure identity cards', slug: 'idcards' },
  { name: 'Photo Frames', description: 'Keepsake photo displays', slug: 'photo-frames' },
  { name: 'Sublimation Print', description: 'Full-color transfer printing', slug: 'sublimation-print' },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    message: 'RARA Customize delivered beautiful T-shirts on time. The print quality and service were excellent.',
    rating: 5,
  },
  {
    name: 'Amit Raj',
    message: 'The custom mugs were perfect for our anniversary gifts. Fast delivery and friendly support.',
    rating: 5,
  },
  {
    name: 'Sneha Patel',
    message: 'Great choice for bulk event printing. The visiting cards looked premium and arrived quickly.',
    rating: 5,
  },
];

export default function HomePage() {
  const [catalog, setCatalog] = useState<Product[]>(defaultProducts);

  useEffect(() => {
    setCatalog(readProducts());
    const onStorage = () => setCatalog(readProducts());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const featuredProducts = useMemo(() => catalog.slice(0, 8), [catalog]);

  return (
    <section className="container mx-auto py-8 sm:py-10 lg:py-14">
      <Hero />
      <Slider />

      <section className="mt-16 rounded-[30px] border border-slate-200 bg-white/80 p-6 shadow-soft backdrop-blur-sm sm:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Shop categories</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Explore all our custom print products</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">Custom T-shirts, mugs, keychains, ID cards, visiting cards, photo frames, and full sublimation print products for your brand, gifting, and events.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-7">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Featured products</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Best sellers for your next order</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">Add your favorite custom product to the cart or order directly via WhatsApp for a faster quote.</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-[30px] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="grid gap-4 lg:grid-cols-4">
          {[
            { title: 'Affordable Price', description: 'Budget-friendly rates for every print order.' },
            { title: 'High Quality Printing', description: 'Sharp colors with premium ink and materials.' },
            { title: 'Fast Delivery', description: 'Quick dispatch across India with safe packaging.' },
            { title: 'Bulk Order Support', description: 'Flexible bulk pricing and fast event fulfilment.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[24px] border border-slate-200 bg-slate-50 p-6 transition hover:border-brand/20 hover:bg-brand-soft">
              <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">What customers say</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Happy reviews from clients</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">Customers love our quality prints and quick support on custom orders.</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((review) => (
            <div key={review.name} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-base font-semibold text-brand">{review.name.charAt(0)}</span>
                <div>
                  <p className="font-semibold text-slate-900">{review.name}</p>
                  <p>{'⭐'.repeat(review.rating)}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-7 text-slate-600">{review.message}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
