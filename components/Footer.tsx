'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getSiteConfig } from '@/lib/site-config';

export default function Footer() {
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
    <footer className="mt-14 border-t border-slate-200 bg-white/90 py-12 backdrop-blur-sm">
      <div className="container mx-auto grid gap-10 md:grid-cols-3">
        <div className="space-y-4">
          <div className="text-2xl font-semibold text-brand">{siteConfig.brandName}</div>
          <p className="max-w-md text-sm leading-7 text-slate-600">{siteConfig.slogan} with custom T-shirts, mugs, keychains, visiting cards, and ID cards from a trusted print partner.</p>
          <div className="space-y-2 text-sm text-slate-700">
            <p>📞 {siteConfig.phone}</p>
            <p>✉️ <a href={`mailto:${siteConfig.email}`} className="font-medium text-brand">{siteConfig.email}</a></p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Quick links</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-600">
            <Link href="/" className="transition hover:text-brand">Home</Link>
            <Link href="/shop" className="transition hover:text-brand">Shop</Link>
            <Link href="/contact" className="transition hover:text-brand">Contact</Link>
            <Link href="/privacy" className="transition hover:text-brand">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-brand">Terms & Conditions</Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Stay connected</h3>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">Reach out on WhatsApp for instant support or ask for a custom order quote directly.</p>
        </div>
      </div>
    </footer>
  );
}
