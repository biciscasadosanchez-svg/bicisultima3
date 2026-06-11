'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';



const accessories = [
  { id: 1, name: 'Módulo GPS Integrado', price: 450, img: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80', desc: 'Rastreo global 24/7 con alarma conectada a la App VERON.' },
  { id: 2, name: 'Seguro Antirrobo Premium', price: 150, img: 'https://images.unsplash.com/photo-1596767554907-f3c3065b2178?auto=format&fit=crop&w=600&q=80', desc: 'Cobertura total el primer año contra robo y vandalismo.' },
  { id: 3, name: 'Candado en U Titanio', price: 120, img: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=600&q=80', desc: 'Nivel máximo de seguridad (Nivel 15). Resistente a cizallas.' },
  { id: 4, name: 'Casco Inteligente LED', price: 180, img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80', desc: 'Con luces de freno automáticas e intermitentes integrados.' },
  { id: 5, name: 'Bolsa Impermeable 20L', price: 85, img: 'https://images.unsplash.com/photo-1550020138-1ee4b77f80dd?auto=format&fit=crop&w=600&q=80', desc: 'Bolsa de alta capacidad totalmente resistente al agua.' },
  { id: 6, name: 'Bomba de Aire Portátil Digital', price: 65, img: 'https://images.unsplash.com/photo-1591544485587-6e6a1005a8f5?auto=format&fit=crop&w=600&q=80', desc: 'Inflado automático preciso y batería recargable por USB-C.' }
];

export default function AccesoriosPage() {
  const [fromPage, setFromPage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setFromPage(params.get('from'));
    }
  }, []);

  const backHref = fromPage === 'veron-fold' ? '/veron-fold' : '/veron-mountain';
  const backText = fromPage === 'veron-fold' ? 'Volver a VeronFold' : 'Volver a VeronMountain';

  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0' }}>Accesorios Oficiales</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Equipa tu bicicleta VERON con la mejor tecnología y seguridad del mercado.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {accessories.map((item) => (
          <div key={item.id} style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', transition: 'transform 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ height: '250px', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
              <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem' }}>{item.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>{item.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--primary)' }}>{item.price} €</span>
                <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Añadir</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <Link href={backHref} className="btn btn-secondary">
          {backText}
        </Link>
      </div>
    </div>
  );
}
