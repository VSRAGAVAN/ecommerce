import Link from 'next/link';

export default function EmptyCartIllustration() {
  return (
    <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-600">
      <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-brand/10 text-brand">🛒</div>
      <h2 className="text-2xl font-semibold text-slate-900">Your cart is empty</h2>
      <p className="mt-3 text-sm text-slate-600">Add custom products to cart, or start a WhatsApp chat to request a custom order.</p>
      <Link href="/shop" className="mt-6 inline-flex rounded-2xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-light">
        Start shopping
      </Link>
    </div>
  );
}
