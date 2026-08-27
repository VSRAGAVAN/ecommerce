'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { ArrowRight, CreditCard, Phone, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store/cart-store';
import Toast from '@/components/Toast';

export default function CheckoutPage() {
  const clearCart = useCartStore((state) => state.clearCart);
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: '',
    payment: 'cod',
  });
  const [toast, setToast] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearCart();
    setToast('Order placed successfully. Our team will contact you shortly!');
    setForm({ ...form, notes: '' });
  };

  return (
    <section className="container mx-auto py-10 sm:py-14 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] bg-white p-8 shadow-card">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Checkout</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Complete your custom print order</h1>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-5">
            {[
              { label: 'Full Name', name: 'fullName', type: 'text' },
              { label: 'Mobile Number', name: 'mobile', type: 'tel' },
              { label: 'Email', name: 'email', type: 'email' },
            ].map((field) => (
              <label key={field.name} className="space-y-2 text-sm font-semibold text-slate-700">
                <span>{field.label}</span>
                <input value={form[field.name as keyof typeof form]} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} type={field.type} required />
              </label>
            ))}

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              <span>Address</span>
              <textarea value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} rows={4} required />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>City</span>
                <input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} required />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>State</span>
                <input value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} required />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>Pincode</span>
                <input value={form.pincode} onChange={(event) => setForm({ ...form, pincode: event.target.value })} required />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>Order Notes</span>
                <input value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Additional customization details" />
              </label>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <p className="text-lg font-semibold text-slate-900">Payment options</p>
              <div className="mt-4 grid gap-3">
                {[
                  { value: 'cod', label: 'Cash on Delivery', icon: <ShieldCheck size={16} /> },
                  { value: 'upi', label: 'UPI / Razorpay (placeholder)', icon: <CreditCard size={16} /> },
                ].map((option) => (
                  <label key={option.value} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 transition hover:border-brand">
                    <input type="radio" name="payment" value={option.value} checked={form.payment === option.value} onChange={(event) => setForm({ ...form, payment: event.target.value })} className="h-4 w-4 accent-brand" />
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand/5 text-brand">{option.icon}</span>
                    <span className="text-sm font-semibold text-slate-900">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary inline-flex items-center justify-center gap-2 py-4 text-base">
              Place order
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        <aside className="rounded-[32px] bg-white p-8 shadow-card">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Need help?</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Contact our support team</h2>
            </div>
            <div className="space-y-3 text-slate-600">
              <p className="flex items-center gap-2"><Phone size={18} className="text-brand" /> +91 6369948660</p>
              <p>Can’t decide on a design? Chat with us on WhatsApp for instant help.</p>
            </div>
            <Link href="https://wa.me/916369948660?text=Hi%20RARA%20Customize,%20I%20need%20help%20with%20checkout" target="_blank" rel="noreferrer" className="btn-secondary w-full text-center">
              Chat on WhatsApp
            </Link>
          </div>
        </aside>
      </div>

      {toast ? <Toast message={toast} onClose={() => setToast('')} /> : null}
    </section>
  );
}
