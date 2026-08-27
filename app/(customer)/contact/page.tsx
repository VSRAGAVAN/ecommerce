import Link from 'next/link';

export default function ContactPage() {
  return (
    <section className="container mx-auto py-10 sm:py-14 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] bg-white p-10 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Contact</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900">Get in touch with RARA Customize</h1>
          <p className="mt-4 max-w-2xl text-slate-600">Need a custom T-shirt, mug, keychain, ID card or visiting card? Reach out directly and our team will help you finalize your order.</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Phone / WhatsApp</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">+91 6369948660</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Email</p>
              <a href="mailto:raracustomize@gmail.com" className="mt-3 block text-xl font-semibold text-brand">raracustomize@gmail.com</a>
            </div>
          </div>

          <div className="mt-10 rounded-[32px] border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">WhatsApp support</h2>
            <p className="mt-3 text-slate-600">Start a custom order conversation with one click.</p>
            <Link href="https://wa.me/916369948660?text=Hi%20RARA%20Customize,%20I%20want%20to%20order%20a%20custom%20product." target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-light">
              Chat on WhatsApp
            </Link>
          </div>
        </div>

        <div className="rounded-[32px] bg-white p-8 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900">Find us</h2>
          <div className="mt-6 h-[320px] rounded-[32px] bg-slate-100 p-6 text-slate-600">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Google Maps placeholder</p>
            <div className="mt-4 h-full rounded-[28px] bg-gradient-to-br from-slate-200 via-white to-slate-200 p-6">
              <p className="text-base">Map preview is not available in this demo environment.</p>
              <p className="mt-2 text-sm">Use the address in your order confirmation for pickup or delivery details.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
