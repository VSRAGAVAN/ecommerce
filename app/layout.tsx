import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BottomNav from '@/components/BottomNav';
import { defaultSiteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `${defaultSiteConfig.brandName} | Custom T-Shirts, Mugs, Keychains & Printing`,
  description: `Order personalized T-shirts, mugs, keychains, ID cards, and visiting cards online from ${defaultSiteConfig.brandName}.`,
  openGraph: {
    title: `${defaultSiteConfig.brandName} | ${defaultSiteConfig.slogan}`,
    description: `Order personalized T-shirts, mugs, keychains, ID cards, and visiting cards online from ${defaultSiteConfig.brandName}.`,
    type: 'website',
    url: 'https://raracustomize.example.com',
    images: [{ url: defaultSiteConfig.logo, width: 1200, height: 630, alt: defaultSiteConfig.brandName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${defaultSiteConfig.brandName} | Custom Printing`,
    description: `Order personalized T-shirts, mugs, keychains, ID cards, and visiting cards online from ${defaultSiteConfig.brandName}.`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,91,214,0.12),_transparent_25%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_100%)]">
          <Navbar />
          <main className="mx-auto w-full max-w-[1400px] px-3 sm:px-5">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
