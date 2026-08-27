import Link from 'next/link';
import { Home, ShoppingBag, MessageCircle, Heart } from 'lucide-react';

export default function BottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 block md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between rounded-t-3xl border border-slate-200 border-b-0 bg-white px-5 py-3 shadow-xl">
        <Link href="/" className="flex flex-col items-center gap-1 text-slate-600 hover:text-brand">
          <Home size={20} />
          <span className="text-[11px]">Home</span>
        </Link>
        <Link href="/shop" className="flex flex-col items-center gap-1 text-slate-600 hover:text-brand">
          <ShoppingBag size={20} />
          <span className="text-[11px]">Shop</span>
        </Link>
        <Link href="https://wa.me/916369948660?text=Hi%20RARA%20Customize,%20I%20want%20to%20order%20a%20custom%20product." target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 text-slate-600 hover:text-brand">
          <MessageCircle size={20} />
          <span className="text-[11px]">WhatsApp</span>
        </Link>
        <button type="button" className="flex flex-col items-center gap-1 text-slate-600 hover:text-brand">
          <Heart size={20} />
          <span className="text-[11px]">Wishlist</span>
        </button>
      </div>
    </div>
  );
}
