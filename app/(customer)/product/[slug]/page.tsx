import { notFound } from 'next/navigation';
import { products } from '@/lib/products';
import ProductDetailsClient from '@/components/ProductDetailsClient';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}
