'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '@/lib/products';
import { useCartStore } from '@/store/cart-store';
import { formatCurrency, getWhatsAppLink } from '@/lib/utils';
import { useState } from 'react';
import QuickViewModal from '@/components/QuickViewModal';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.18 }}
        className="group rounded-[28px] border border-slate-200 bg-white p-4 shadow-card transition hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
      >
        <div className="relative overflow-hidden rounded-[22px] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-3 shadow-inner">
          <div className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand shadow-sm">
            {product.category.replace('-', ' ')}
          </div>

          <div className="overflow-hidden rounded-[18px] border border-slate-200 bg-white p-2 shadow-sm">
            <Image src={product.image} alt={product.name} width={320} height={240} className="h-56 w-full rounded-[14px] object-cover transition duration-300 group-hover:scale-[1.02]" />
          </div>

          <button type="button" className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm transition hover:bg-brand hover:text-white" onClick={() => setIsOpen(true)} aria-label="Quick view">
            <Eye size={18} />
          </button>
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand/80">{product.category.replace('-', ' ')}</p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">{product.name}</h2>
          </div>
          <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600" aria-label="Wishlist">
            <Heart size={17} />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={14} fill="currentColor" />
          ))}
          <span className="ml-1 text-xs font-medium text-slate-500">{product.rating.toFixed(1)}</span>
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-600">{product.description}</p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xl font-semibold text-slate-900">{formatCurrency(product.price)}</p>
            <p className="text-sm text-slate-500 line-through">{formatCurrency(product.originalPrice)}</p>
          </div>
          <button type="button" onClick={() => addItem(product)} className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm">
            <ShoppingBag size={16} />
            Add
          </button>
        </div>

        <Link href={getWhatsAppLink(`I want to customize the ${product.name}`)} className="mt-5 block text-center text-sm font-semibold text-brand transition hover:text-brand-deep">
          Customize on WhatsApp
        </Link>
      </motion.article>

      <QuickViewModal product={product} open={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
