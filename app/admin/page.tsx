'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Lock, LogOut, ShieldAlert } from 'lucide-react';
import { defaultSiteConfig, getSiteConfig, setSiteConfig, type SiteConfig } from '@/lib/site-config';
import { products as initialProducts, type Product, type ProductCategory } from '@/lib/products';

const storageKey = 'rara-admin-products';
const ADMIN_EMAIL = 'rara@gmail.com';
const ADMIN_PASSWORD = '6369948660';
const AUTH_STORAGE_KEY = 'rara-admin-auth';

const categoryOptions: { value: ProductCategory; label: string }[] = [
  { value: 'tshirts', label: 'T-Shirts' },
  { value: 'mugs', label: 'Mugs' },
  { value: 'keychains', label: 'Keychains' },
  { value: 'visiting-cards', label: 'Visiting Cards' },
  { value: 'idcards', label: 'ID Cards' },
  { value: 'photo-frames', label: 'Photo Frames' },
  { value: 'sublimation-print', label: 'Sublimation Print' },
];

function readStoredProducts(): Product[] {
  if (typeof window === 'undefined') return initialProducts;
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as Product[]) : initialProducts;
  } catch {
    return initialProducts;
  }
}

function saveStoredProducts(items: Product[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(storageKey, JSON.stringify(items));
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [siteConfig, setSiteConfigState] = useState<SiteConfig>(defaultSiteConfig);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [summary, setSummary] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'tshirts' as ProductCategory,
    price: 0,
    originalPrice: 0,
    description: '',
    image: '/products/product-placeholder.svg',
    customizable: true,
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const auth = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (auth === 'true') {
        setIsAuthenticated(true);
      }
      setProducts(readStoredProducts());
      setSiteConfigState(getSiteConfig());
    }
  }, []);

  useEffect(() => {
    if (products.length) {
      saveStoredProducts(products);
    }
  }, [products]);

  const productStats = useMemo(() => {
    const totalValue = products.reduce((sum, product) => sum + product.price, 0);
    return {
      count: products.length,
      avgPrice: products.length ? Math.round(totalValue / products.length) : 0,
    };
  }, [products]);

  const updateSite = (key: keyof SiteConfig, value: string) => {
    const next = { ...siteConfig, [key]: value };
    setSiteConfigState(next);
    setSiteConfig(next);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, key: 'logo' | 'banner') => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      updateSite(key, result);
    };
    reader.readAsDataURL(file);
  };

  const handleProductField = (id: number, key: keyof Product, value: string | number | boolean) => {
    setProducts((current) =>
      current.map((product) => {
        if (product.id !== id) return product;
        return { ...product, [key]: value };
      }),
    );
  };

  const handleCreateProduct = () => {
    const trimmedName = newProduct.name.trim();
    if (!trimmedName) return;

    const nextItem: Product = {
      id: Date.now(),
      slug: trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name: trimmedName,
      category: newProduct.category,
      price: Number(newProduct.price) || 0,
      originalPrice: Number(newProduct.originalPrice) || Number(newProduct.price) || 0,
      image: newProduct.image,
      description: newProduct.description || 'Custom product ready for order.',
      customizable: newProduct.customizable,
      popularity: 90,
      rating: 4.8,
    };

    setProducts((current) => [nextItem, ...current]);
    setNewProduct({
      name: '',
      category: 'tshirts',
      price: 0,
      originalPrice: 0,
      description: '',
      image: '/products/product-placeholder.svg',
      customizable: true,
    });
    setSummary('New product added to the catalog.');
  };

  const handleProductImage = (id: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const value = typeof reader.result === 'string' ? reader.result : '';
      setProducts((current) => current.map((product) => (product.id === id ? { ...product, image: value } : product)));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setSummary('Settings saved to browser storage. Refresh the storefront to view the changes.');
    setSiteConfig(siteConfig);
    saveStoredProducts(products);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail.trim().toLowerCase() === ADMIN_EMAIL && loginPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      }
      setLoginError('');
    } else {
      setLoginError('Invalid credentials! Only authorized admin email & password are accepted.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="container mx-auto flex min-h-[75vh] items-center justify-center py-10">
        <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
              <Lock size={28} />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-slate-900">Admin Portal Sign In</h1>
            <p className="mt-1 text-sm text-slate-500">Enter authorized admin credentials to continue</p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-600">
                <ShieldAlert size={18} className="shrink-0 text-red-500" />
                <span>{loginError}</span>
              </div>
            )}

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">Email Address</span>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="rara@gmail.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand focus:bg-white"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">Password</span>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand focus:bg-white"
              />
            </label>

            <button type="submit" className="btn-primary w-full py-3 text-sm font-semibold">
              Sign In to Admin
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto py-10 sm:py-14 lg:py-20">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Admin dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Manage your storefront catalog</h1>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={handleSave} className="btn-primary inline-flex items-center justify-center">
            Save changes
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-red-600"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {summary ? (
        <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">{summary}</div>
      ) : null}

      <div className="grid gap-8 xl:grid-cols-[1.1fr_1.9fr]">
        <aside className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Brand settings</h2>
            <div className="mt-5 space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">Brand name</span>
                <input value={siteConfig.brandName} onChange={(e) => updateSite('brandName', e.target.value)} />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">Slogan</span>
                <input value={siteConfig.slogan} onChange={(e) => updateSite('slogan', e.target.value)} />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">Phone</span>
                <input value={siteConfig.phone} onChange={(e) => updateSite('phone', e.target.value)} />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">Email</span>
                <input value={siteConfig.email} onChange={(e) => updateSite('email', e.target.value)} />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">WhatsApp number</span>
                <input value={siteConfig.whatsappNumber} onChange={(e) => updateSite('whatsappNumber', e.target.value)} />
              </label>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Logo & banner</h2>
            <div className="mt-5 space-y-5">
              <div>
                <p className="mb-2 text-sm font-semibold text-slate-700">Logo preview</p>
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <Image src={siteConfig.logo || '/logo.svg'} alt="Brand logo" width={60} height={60} className="rounded-2xl bg-white" />
                  <span className="font-medium text-slate-800">{siteConfig.brandName}</span>
                </div>
                <input type="file" accept="image/*" className="mt-3" onChange={(e) => handleImageUpload(e, 'logo')} />
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-slate-700">Banner preview</p>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2">
                  <Image src={siteConfig.banner || '/products/product-placeholder.svg'} alt="Store banner" width={800} height={240} className="h-36 w-full rounded-xl object-cover" />
                </div>
                <input type="file" accept="image/*" className="mt-3" onChange={(e) => handleImageUpload(e, 'banner')} />
              </div>
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Home page content</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="block space-y-2 md:col-span-2">
                <span className="text-sm font-semibold text-slate-700">Hero title</span>
                <input value={siteConfig.heroTitle} onChange={(e) => updateSite('heroTitle', e.target.value)} />
              </label>
              <label className="block space-y-2 md:col-span-2">
                <span className="text-sm font-semibold text-slate-700">Hero description</span>
                <textarea rows={4} value={siteConfig.heroDescription} onChange={(e) => updateSite('heroDescription', e.target.value)} />
              </label>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Add new product</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="block space-y-2 md:col-span-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Product name</span>
                <input value={newProduct.name} onChange={(e) => setNewProduct((current) => ({ ...current, name: e.target.value }))} placeholder="Custom T-Shirt" />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Category</span>
                <select value={newProduct.category} onChange={(e) => setNewProduct((current) => ({ ...current, category: e.target.value as ProductCategory }))}>
                  {categoryOptions.map((category) => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Customizable</span>
                <select value={String(newProduct.customizable)} onChange={(e) => setNewProduct((current) => ({ ...current, customizable: e.target.value === 'true' }))}>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Price</span>
                <input type="number" value={newProduct.price} onChange={(e) => setNewProduct((current) => ({ ...current, price: Number(e.target.value) }))} />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Original price</span>
                <input type="number" value={newProduct.originalPrice} onChange={(e) => setNewProduct((current) => ({ ...current, originalPrice: Number(e.target.value) }))} />
              </label>

              <label className="block space-y-2 md:col-span-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Product description</span>
                <textarea rows={3} value={newProduct.description} onChange={(e) => setNewProduct((current) => ({ ...current, description: e.target.value }))} placeholder="Describe the product and customization options..." />
              </label>

              <div className="md:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-700">Image preview</p>
                  <button type="button" className="text-xs font-semibold uppercase tracking-[0.2em] text-brand" onClick={() => setNewProduct((current) => ({ ...current, image: '/products/product-placeholder.svg' }))}>Reset</button>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2">
                  <Image src={newProduct.image} alt="New product preview" width={300} height={200} className="h-32 w-full rounded-xl object-cover" />
                </div>
                <input type="file" accept="image/*" className="mt-3 w-full" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    const result = typeof reader.result === 'string' ? reader.result : '/products/product-placeholder.svg';
                    setNewProduct((current) => ({ ...current, image: result }));
                  };
                  reader.readAsDataURL(file);
                }} />
              </div>

              <div className="md:col-span-2">
                <button type="button" onClick={handleCreateProduct} className="btn-primary w-full">Add product to catalog</button>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-slate-900">Product catalog</h2>
              <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">{productStats.count} items</span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Total products</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">{productStats.count}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Average price</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">₹{productStats.avgPrice}</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {products.map((product) => (
                <div key={product.id} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                  <div className="grid gap-4 md:grid-cols-[160px_1fr]">
                    <div className="rounded-2xl bg-white p-2">
                      <Image src={product.image || '/products/product-placeholder.svg'} alt={product.name} width={160} height={120} className="h-28 w-full rounded-xl object-cover" />
                      <input type="file" accept="image/*" className="mt-2 w-full text-xs" onChange={(e) => handleProductImage(product.id, e)} />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <label className="block w-full space-y-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Product name</span>
                          <input value={product.name} onChange={(e) => handleProductField(product.id, 'name', e.target.value)} />
                        </label>
                        <button type="button" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-red-600" onClick={() => setProducts((current) => current.filter((item) => item.id !== product.id))}>Delete</button>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <label className="block space-y-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Category</span>
                          <select value={product.category} onChange={(e) => handleProductField(product.id, 'category', e.target.value as ProductCategory)}>
                            {categoryOptions.map((category) => (
                              <option key={category.value} value={category.value}>{category.label}</option>
                            ))}
                          </select>
                        </label>

                        <label className="block space-y-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</span>
                          <select value={String(product.customizable)} onChange={(e) => handleProductField(product.id, 'customizable', e.target.value === 'true')}>
                            <option value="true">Customizable</option>
                            <option value="false">Standard</option>
                          </select>
                        </label>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <label className="block space-y-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Price</span>
                          <input type="number" value={product.price} onChange={(e) => handleProductField(product.id, 'price', Number(e.target.value))} />
                        </label>
                        <label className="block space-y-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Original price</span>
                          <input type="number" value={product.originalPrice} onChange={(e) => handleProductField(product.id, 'originalPrice', Number(e.target.value))} />
                        </label>
                      </div>

                      <label className="block space-y-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Description</span>
                        <textarea rows={3} value={product.description} onChange={(e) => handleProductField(product.id, 'description', e.target.value)} />
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
