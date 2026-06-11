import React from 'react';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export default async function EmpresaPage({ params }: Props) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="container" style={{ padding: '2rem', marginTop: '8rem', minHeight: '60vh', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>{title}</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
        En VERON estamos comprometidos con ofrecer la mejor experiencia. 
        El contenido detallado de esta sección de Empresa estará disponible próximamente.
      </p>
      <Link href="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
}
