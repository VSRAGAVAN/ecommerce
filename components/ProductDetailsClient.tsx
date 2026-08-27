'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Product } from '@/lib/products';
import { useCartStore } from '@/store/cart-store';
import { formatCurrency, getWhatsAppLink } from '@/lib/utils';

export default function ProductDetailsClient({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [size, setSize] = useState(product.sizes?.[0] ?? 'Standard');
  const [quantity, setQuantity] = useState(1);

  const discount = useMemo(() => product.originalPrice - product.price, [product]);
  const whatsappLink = getWhatsAppLink(`I want to customize the ${product.name}${product.sizes ? ` in size ${size}` : ''}`);

  return (
    <section className="container mx-auto py-10 sm:py-14 lg:py-20">
      <div className="grid gap-10 rounded-[32px] bg-white p-8 shadow-card lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[28px] bg-slate-100 p-6">
            <Image src={product.image} alt={product.name} width={720} height={520} className="h-full w-full rounded-[28px] object-contain" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {product.sizes?.map((option) => (
              <button key={option} type="button" onClick={() => setSize(option)} className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${size === option ? 'border-brand bg-brand/10 text-brand' : 'border-slate-200 bg-white text-slate-700 hover:border-brand'}`}>
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">{product.category.replace('-', ' ')}</p>
            <h1 className="text-3xl font-semibold text-slate-900">{product.name}</h1>
            <p className="max-w-xl text-slate-600">{product.description}</p>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-4xl font-semibold text-slate-900">{formatCurrency(product.price)}</p>
                <p className="text-sm text-slate-500 line-through">{formatCurrency(product.originalPrice)}</p>
              </div>
              <div className="text-right text-sm text-slate-600">
                <p>Save {formatCurrency(discount)}</p>
                <p className="mt-1">Rating {product.rating.toFixed(1)} ⭐</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
            <div className="rounded-[28px] border border-slate-200 bg-white p-4">
              <p className="text-sm font-semibold text-slate-700">Quantity</p>
              <div className="mt-3 flex items-center gap-3">
                <button onClick={() => setQuantity((qty) => Math.max(1, qty - 1))} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">-</button>
                <span className="min-w-[2rem] text-center text-base font-semibold text-slate-900">{quantity}</span>
                <button onClick={() => setQuantity((qty) => qty + 1)} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">+</button>
              </div>
            </div>
            <div className="rounded-[28px] border border-slate-200 bg-white p-4">
              <p className="text-sm font-semibold text-slate-700">Size</p>
              <p className="mt-3 text-base text-slate-900">{size}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={() => addItem(product, size)} className="btn-primary inline-flex items-center justify-center gap-2">
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <Link href="/checkout" className="btn-secondary inline-flex items-center justify-center gap-2">
              Buy Now
              <ArrowRight size={18} />
            </Link>
          </div>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand hover:text-brand-light">
            Customize on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
