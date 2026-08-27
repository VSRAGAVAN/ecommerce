import { ArrowRight, Phone, Sparkles, ShieldCheck, Truck, Star } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getSiteConfig } from '@/lib/site-config';

export default function Hero() {
  const [siteConfig, setSiteConfig] = useState({
    brandName: 'RARA Customize',
    slogan: 'Print Your Identity',
    logo: '/logo.svg',
    phone: '+91 6369948660',
    email: 'raracustomize@gmail.com',
    whatsappNumber: '916369948660',
    heroTitle: 'Print Your Identity with custom apparel, mugs, keychains, ID cards and visiting cards.',
    heroDescription: 'Bring your design to life with premium printing, fast delivery and WhatsApp ordering for every custom print need.',
    banner: '/products/product-placeholder.svg',
  });

  useEffect(() => {
    const saved = getSiteConfig();
    setSiteConfig(saved);
    const onStorage = () => setSiteConfig(getSiteConfig());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const trustPoints = [
    { icon: Truck, label: 'Fast dispatch' },
    { icon: ShieldCheck, label: 'Premium quality' },
    { icon: Star, label: 'Loved by 2k+ buyers' },
  ];

  return (
    <section className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-brand via-sky-600 to-cyan-500 px-6 py-8 text-white shadow-soft sm:px-8 lg:px-10 lg:py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.24),_transparent_28%)]" />
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-xl">
          <div className="premium-pill">
            <Sparkles size={12} />
            {siteConfig.brandName}
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {siteConfig.heroTitle}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-8 text-slate-100/90">
            {siteConfig.heroDescription}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="/shop" className="btn-primary inline-flex items-center justify-center gap-2">
              Shop Now
              <ArrowRight size={18} />
            </a>
            <a href="https://wa.me/916369948660?text=Hi%20RARA%20Customize,%20I%20want%20to%20order%20a%20custom%20product." target="_blank" rel="noreferrer" className="btn-secondary inline-flex items-center justify-center gap-2 border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white">
              <Phone className="h-4 w-4 text-white" />
              Customize on WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {trustPoints.map(({ icon: Icon, label }) => (
              <div key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/90">
                <Icon className="h-4 w-4 text-cyan-100" />
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-4 h-28 w-28 rounded-full bg-cyan-200/30 blur-3xl" />
          <div className="absolute -bottom-5 -left-4 h-28 w-28 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="relative overflow-hidden rounded-[30px] border border-white/20 bg-white/10 p-3 shadow-[0_30px_80px_rgba(15,23,42,0.22)] backdrop-blur-xl">
            <div className="rounded-[25px] bg-white p-3 text-slate-900">
              <div className="mb-3 flex items-center justify-between rounded-2xl bg-slate-100 px-3 py-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-brand-soft">
                    <Image src={siteConfig.logo || '/logo.svg'} alt={`${siteConfig.brandName} logo`} width={30} height={30} className="rounded-xl object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{siteConfig.brandName}</p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Custom print shop</p>
                  </div>
                </div>
                <div className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  New
                </div>
              </div>

              <div className="overflow-hidden rounded-[22px] bg-slate-100">
                <Image src={siteConfig.banner || '/products/product-placeholder.svg'} alt="Featured collection banner" width={700} height={420} className="h-64 w-full object-cover" />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {['T-Shirts', 'Mugs', 'Keychains', 'Badges'].map((item) => (
                  <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
