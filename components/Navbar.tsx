'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, Sparkles } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useEffect, useState } from 'react';
import { getSiteConfig } from '@/lib/site-config';

export default function Navbar() {
  const itemCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const [open, setOpen] = useState(false);
  const [siteConfig, setSiteConfig] = useState({
    brandName: 'RARA Customize',
    slogan: 'Print Your Identity',
    logo: '/logo.svg',
    phone: '+91 6369948660',
    email: 'raracustomize@gmail.com',
    whatsappNumber: '916369948660',
    heroTitle: '',
    heroDescription: '',
    banner: '/products/product-placeholder.svg',
  });

  useEffect(() => {
    const saved = getSiteConfig();
    setSiteConfig(saved);
    const onStorage = () => setSiteConfig(getSiteConfig());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-4 py-4">
        <Link href="/" className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-2 py-2 shadow-sm transition hover:shadow-md">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-brand-soft">
            <Image src={siteConfig.logo || '/logo.svg'} alt={siteConfig.brandName} width={36} height={36} className="rounded-xl object-cover" />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">{siteConfig.brandName}</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{siteConfig.slogan}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-2 md:flex">
          <Link href="/" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-brand">Home</Link>
          <Link href="/shop" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-brand">Shop</Link>
          <Link href="/#about" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-brand">About</Link>
          <Link href="/contact" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-brand">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/shop" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand/30 hover:text-brand">
            <Search size={18} />
          </Link>
          <Link href="/cart" className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand/30 hover:text-brand">
            <ShoppingCart size={18} />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white">{itemCount}</span>
            ) : null}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white/95 p-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link href="/" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand">Home</Link>
            <Link href="/shop" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand">Shop</Link>
            <Link href="/#about" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand">About</Link>
            <Link href="/contact" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand">Contact</Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
