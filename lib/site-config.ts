export type SiteConfig = {
  brandName: string;
  slogan: string;
  phone: string;
  email: string;
  whatsappNumber: string;
  logo: string;
  banner: string;
  heroTitle: string;
  heroDescription: string;
};

export const defaultSiteConfig: SiteConfig = {
  brandName: 'RARA Customize',
  slogan: 'Print Your Identity',
  phone: '+91 6369948660',
  email: 'raracustomize@gmail.com',
  whatsappNumber: '916369948660',
  logo: '/logo.svg',
  banner: '/products/product-placeholder.svg',
  heroTitle: 'Print Your Identity with custom apparel, mugs, keychains, ID cards and visiting cards.',
  heroDescription:
    'Bring your design to life with premium printing, fast delivery and WhatsApp ordering for every custom print need.',
};

export function getSiteConfig(): SiteConfig {
  if (typeof window === 'undefined') {
    return defaultSiteConfig;
  }

  try {
    const saved = window.localStorage.getItem('rara-site-config');
    if (!saved) return defaultSiteConfig;
    return { ...defaultSiteConfig, ...JSON.parse(saved) };
  } catch {
    return defaultSiteConfig;
  }
}

export function setSiteConfig(config: SiteConfig) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('rara-site-config', JSON.stringify(config));
}
