'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#f8fafc', padding: '5rem 0 2rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
          
          {/* Column 1: Brand & Newsletter */}
          <div>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
              <img 
                src="/images/logo.png" 
                alt="VERON Logo" 
                style={{ 
                  height: '100px', 
                  width: 'auto', 
                  display: 'block',
                  filter: 'brightness(0) invert(1)',
                }} 
              />
            </Link>
            <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: '1.6', maxWidth: '90%' }}>
              Revolucionando la movilidad urbana y de montaña con bicicletas eléctricas de alto rendimiento y diseño excepcional.
            </p>
            
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontWeight: 'bold', marginBottom: '1rem', color: '#fff' }}>Suscríbete a nuestra newsletter</h4>
              <form style={{ display: 'flex', gap: '0.5rem' }} onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Tu correo electrónico" 
                  style={{ flex: 1, padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', border: 'none', backgroundColor: '#1e293b', color: '#fff', outline: 'none' }}
                />
                <button type="submit" style={{ padding: '0.8rem 1.5rem', backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', fontWeight: 'bold', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer', transition: 'background 0.2s' }}>
                  Suscribir
                </button>
              </form>
            </div>

            <div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#94a3b8', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>📍 Calle de la Innovación, 123. Madrid</li>
                <li>📞 +34 900 123 456</li>
                <li>✉️ info@veronbikes.com</li>
              </ul>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                {['Instagram', 'Twitter', 'YouTube'].map(social => (
                  <a key={social} href="#" style={{ color: '#94a3b8', fontSize: '0.9rem', textDecoration: 'underline' }}>{social}</a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Column 2: Producto */}
          <div>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Producto</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><Link href="/veron-mountain" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>VeronMountain</Link></li>
              <li><Link href="/veron-fold" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>VeronFold</Link></li>
              <li><Link href="/accesorios" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Accesorios Oficiales</Link></li>
              <li><Link href="/veron-mountain#especificaciones" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Especificaciones</Link></li>
              <li><Link href="/opiniones" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Opiniones de clientes</Link></li>
            </ul>
          </div>

          {/* Column 3: Empresa */}
          <div>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Empresa</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><Link href="/empresa/nuestra-filosofia" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Nuestra Filosofía</Link></li>
              <li><Link href="/empresa/el-equipo" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>El Equipo</Link></li>
              <li><Link href="/blog" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Blog y Novedades</Link></li>
              <li><Link href="/empresa/trabaja-con-nosotros" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Trabaja con nosotros</Link></li>
            </ul>
          </div>
          
          {/* Column 4: Soporte */}
          <div>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Soporte</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><Link href="/soporte/centro-de-ayuda" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Centro de Ayuda</Link></li>
              <li><Link href="/soporte/manuales-de-usuario" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Manuales de Usuario</Link></li>
              <li><Link href="/soporte/garantia-y-devoluciones" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Garantía y Devoluciones</Link></li>
              <li><Link href="/contacto" style={{ color: '#94a3b8', transition: 'color 0.2s' }}>Contactar Soporte</Link></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Row */}
        <div style={{ borderTop: '1px solid #334155', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', color: '#64748b', fontSize: '0.9rem' }}>
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} VERON Bikes. Todos los derechos reservados.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link href="/legal/privacidad">Política de Privacidad</Link>
            <Link href="/legal/cookies">Política de Cookies</Link>
            <Link href="/legal/terminos">Términos y Condiciones</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
