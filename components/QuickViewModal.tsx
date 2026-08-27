'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { X, ShoppingBag } from 'lucide-react';
import { Product } from '@/lib/products';
import { useCartStore } from '@/store/cart-store';
import { formatCurrency, getWhatsAppLink } from '@/lib/utils';

export default function QuickViewModal({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="w-full max-w-3xl rounded-[32px] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">{product.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{product.category.replace('-', ' ')} · Rating {product.rating.toFixed(1)}</p>
              </div>
              <button type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition hover:bg-slate-200">
                <X size={20} />
              </button>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 shadow-inner">
                <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white p-3">
                  <Image src={product.image} alt={product.name} width={320} height={280} className="h-72 w-full rounded-[18px] object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-slate-600">{product.description}</p>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-xl font-semibold text-slate-900">{formatCurrency(product.price)}</p>
                  <p className="text-sm text-slate-500 line-through">{formatCurrency(product.originalPrice)}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => { addItem(product); onClose(); }} className="btn-primary inline-flex items-center gap-2">
                    <ShoppingBag size={16} />
                    Add to cart
                  </button>
                  <a href={getWhatsAppLink(`I want to customize the ${product.name}`)} target="_blank" rel="noreferrer" className="btn-secondary inline-flex items-center justify-center">
                    Customize on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
