import React from 'react';
import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import ProductClient from './ProductClient';
import VeronMountainTemplate from '@/components/product/VeronMountainTemplate';
import VeronFoldTemplate from '@/components/product/VeronFoldTemplate';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);
  if (!product) return { title: 'Producto no encontrado' };
  
  return {
    title: `${product.name} | VERON`,
    description: product.description.es,
  };
}

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);
  
  if (!product) {
    notFound();
  }

  if (product.slug === 'veron-fold') {
    return <VeronFoldTemplate product={product} />;
  }

  if (product.slug === 'veron-mountain') {
    return <VeronMountainTemplate product={product} />;
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem' }}>
      <ProductClient product={product} />
    </div>
  );
}
