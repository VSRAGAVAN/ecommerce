'use client';

import { useEffect, useMemo, useState } from 'react';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { filterProducts } from '@/lib/utils';
import { Search, ArrowUpDown } from 'lucide-react';
import SkeletonCard from '@/components/SkeletonCard';

const categories = [
  { value: '', label: 'All categories' },
  { value: 'tshirts', label: 'T-Shirts' },
  { value: 'mugs', label: 'Mugs' },
  { value: 'keychains', label: 'Keychains' },
  { value: 'idcards', label: 'ID Cards' },
  { value: 'visiting-cards', label: 'Visiting Cards' },
];

const priceRanges = [
  { value: '', label: 'All prices' },
  { value: '0-200', label: 'Under ₹200' },
  { value: '200-400', label: '₹200 - ₹400' },
  { value: '400-800', label: 'Above ₹400' },
];

export default function ShopPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 180);
    return () => clearTimeout(timeout);
  }, []);

  const [minPrice, maxPrice] = priceRange.split('-').map(Number);

  const filteredProducts = useMemo(
    () =>
      filterProducts(products, query, category || undefined, Number.isNaN(minPrice) ? undefined : minPrice, Number.isNaN(maxPrice) ? undefined : maxPrice),
    [query, category, minPrice, maxPrice],
  );

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.popularity - a.popularity;
    });
  }, [filteredProducts, sortBy]);

  return (
    <section className="container mx-auto py-10 sm:py-14 lg:py-20">
      <div className="flex flex-col gap-4 rounded-[32px] bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Shop</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">Browse our custom printing catalog</h1>
          </div>
          <p className="max-w-xl text-slate-600">Filter by category, price, and popularity to find the perfect custom print product.</p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_240px]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Search products</span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input type="text" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or feature" className="pl-11" />
              </div>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Price</span>
              <select value={priceRange} onChange={(event) => setPriceRange(event.target.value)}>
                {priceRanges.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Sort by</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <ArrowUpDown className="text-slate-500" />
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="grow bg-transparent text-slate-900 outline-none">
                  <option value="popularity">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
            <div className="rounded-3xl bg-brand/5 p-4 text-slate-700">
              <p className="text-sm uppercase tracking-[0.2em] text-brand">Showing</p>
              <p className="mt-2 text-3xl font-semibold">{sortedProducts.length}</p>
              <p className="text-sm text-slate-500">products available</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {loaded ? (
          sortedProducts.map((product) => <ProductCard key={product.id} product={product} />)
        ) : (
          Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
        )}
      </div>
    </section>
  );
}
