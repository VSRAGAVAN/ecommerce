'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    title: 'Custom Printing Made Easy',
    description: 'Order custom T-shirts, mugs, keychains and business cards with fast delivery.',
    image: '/products/product-placeholder.svg',
  },
  {
    title: 'Premium Quality Prints',
    description: 'Sharp colors and durable prints for every event and brand.',
    image: '/products/product-placeholder.svg',
  },
  {
    title: 'Design, Order, Deliver',
    description: 'Simple WhatsApp ordering for custom prints and bulk orders.',
    image: '/products/product-placeholder.svg',
  },
  {
    title: 'Perfect For Gifts & Branding',
    description: 'Personalized merch for college, corporate events, and celebrations.',
    image: '/products/product-placeholder.svg',
  },
];

export default function Slider() {
  const [active, setActive] = useState(0);

  return (
    <section className="mt-10 rounded-[32px] bg-white p-6 shadow-card sm:p-8">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-brand to-sky-500 text-white">
        <div className="grid gap-8 px-6 py-10 sm:grid-cols-[1.4fr_1fr] sm:px-10 sm:py-14">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-brand/50">RARA Customize</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">{slides[active].title}</h2>
            <p className="max-w-xl text-base leading-7 text-white/90">{slides[active].description}</p>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setActive((prev) => (prev - 1 + slides.length) % slides.length)} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white transition hover:bg-white/30">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => setActive((prev) => (prev + 1) % slides.length)} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white transition hover:bg-white/30">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="relative hidden items-center justify-center sm:flex">
            <div className="h-72 w-full rounded-[32px] bg-white/10 p-6">
              <Image src={slides[active].image} alt={slides[active].title} width={520} height={360} className="h-full w-full object-contain" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3">
          {slides.map((_, index) => (
            <button key={index} type="button" onClick={() => setActive(index)} className={`h-3 w-3 rounded-full transition ${active === index ? 'bg-white' : 'bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
