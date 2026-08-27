'use client';

import { X, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function CartDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="fixed bottom-28 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-3 text-white shadow-xl transition hover:bg-brand-light md:hidden">
        <ShoppingCart size={18} />
        Open Cart
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm">
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-6 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-brand">Cart Drawer</p>
                  <h2 className="text-xl font-semibold text-slate-900">Your selected prints</h2>
                </div>
                <button type="button" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <X size={18} />
                </button>
              </div>
              <p className="text-slate-600">This drawer is a UI placeholder for a mobile cart experience.</p>
              <Link href="/cart" className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-light">
                Open full cart
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
