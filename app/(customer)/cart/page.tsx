'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { useCartStore } from '@/store/cart-store';
import { calculateGst, formatCurrency } from '@/lib/utils';
import EmptyCartIllustration from '@/components/EmptyCartIllustration';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const gst = useMemo(() => calculateGst(subtotal), [subtotal]);
  const delivery = subtotal > 0 ? 49 : 0;
  const total = subtotal + gst + delivery;

  return (
    <section className="container mx-auto py-10 sm:py-14 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
        <div className="rounded-[32px] bg-white p-6 shadow-card">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Your cart</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">Review your selected prints</h1>
            </div>
            <Link href="/shop" className="btn-secondary">Continue Shopping</Link>
          </div>

          {items.length === 0 ? (
            <EmptyCartIllustration />
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize ?? 'default'}`} className="rounded-[28px] border border-slate-200 p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.selectedSize ? `Size: ${item.selectedSize}` : 'Custom print item'}</p>
                      <p className="mt-2 text-sm text-slate-600">{formatCurrency(item.price)} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                        <Minus size={16} />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold">{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                        <Plus size={16} />
                      </button>
                      <button type="button" onClick={() => removeItem(item.id)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="rounded-[32px] bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-slate-600"> <span>Subtotal</span> <span>{formatCurrency(subtotal)}</span> </div>
            <div className="flex items-center justify-between text-slate-600"> <span>GST (18%)</span> <span>{formatCurrency(gst)}</span> </div>
            <div className="flex items-center justify-between text-slate-600"> <span>Delivery</span> <span>{formatCurrency(delivery)}</span> </div>
            <div className="border-t border-slate-200 pt-4 text-lg font-semibold text-slate-900 flex items-center justify-between"> <span>Total</span> <span>{formatCurrency(total)}</span> </div>
          </div>
          <Link href="/checkout" className="mt-8 btn-primary w-full text-center">Proceed to checkout</Link>
          <a href="https://wa.me/916369948660?text=Hi%20RARA%20Customize,%20I%20want%20help%20with%20my%20order" target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
            Need help on WhatsApp
          </a>
        </aside>
      </div>
    </section>
  );
}
