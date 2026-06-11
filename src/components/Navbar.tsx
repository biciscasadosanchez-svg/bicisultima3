'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: language === 'en' ? 'Home' : 'Inicio', path: '/' },
    { name: 'VeronMountain', path: '/veron-mountain' },
    { name: 'VeronFold', path: '/veron-fold' },
    { name: language === 'en' ? 'Our Philosophy' : 'Nuestra Filosofía', path: '/empresa/nuestra-filosofia' },
    { name: 'Blog', path: '/blog' },
    { name: language === 'en' ? 'Support' : 'Soporte', path: '/soporte/centro-de-ayuda' },
  ];

  const isHome = pathname === '/';
  const isSolid = !isHome || scrolled;

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 50 }}>
      {/* Main Navbar */}
      <nav className={`navbar ${isSolid ? 'scrolled' : ''}`} style={{ position: 'relative', background: isSolid ? '#fff' : 'transparent', borderBottom: 'none', boxShadow: isSolid ? '0 2px 10px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.3s ease' }}>
        <div className="navbar-container" style={{ width: '100%', padding: '0 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1600px', margin: '0 auto' }}>
          {/* Logo */}
          <Link href="/" className="logo" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <img 
              src="/images/logo.png" 
              alt="VERON Logo" 
              style={{ 
                height: '70px', 
                width: 'auto', 
                display: 'block',
                filter: isSolid ? 'brightness(0)' : 'brightness(0) invert(1)',
                transition: 'filter 0.3s ease'
              }} 
            />
          </Link>

          {/* Center Links */}
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`} style={{ flex: '0 1 auto', display: 'flex', justifyContent: 'center', gap: '2rem', textShadow: isSolid ? 'none' : '0 2px 4px rgba(0,0,0,0.8)' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`nav-link ${pathname === link.path ? 'active' : ''}`}
                style={{ color: isSolid ? 'var(--foreground)' : '#fff', fontWeight: 'bold' }}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Area: Phone & Cart */}
          <div className="navbar-actions" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1.5rem', textShadow: isSolid ? 'none' : '0 2px 4px rgba(0,0,0,0.8)' }}>
            <a href="tel:+34921421937" style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem', color: isSolid ? 'var(--foreground)' : '#fff', textDecoration: 'none' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span className="navbar-phone-text">+34 921 421 937</span>
            </a>

            <button 
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              style={{ fontWeight: 'bold', color: isSolid ? 'var(--foreground)' : '#fff', border: 'none', background: 'none', cursor: 'pointer', textShadow: isSolid ? 'none' : '0 2px 4px rgba(0,0,0,0.8)' }}
            >
              {language.toUpperCase()}
            </button>

            <button 
              className="cart-btn" 
              onClick={() => setIsCartOpen(true)}
              aria-label={language === 'en' ? 'Open cart' : 'Abrir carrito'}
              style={{ color: isSolid ? 'var(--foreground)' : '#fff', textShadow: isSolid ? 'none' : '0 2px 4px rgba(0,0,0,0.8)' }}
            >
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            
            <button 
              className="menu-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={language === 'en' ? 'Menu' : 'Menú'}
              style={{ color: isSolid ? 'var(--foreground)' : '#fff' }}
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Top Bar (Now below Navbar) */}
      <div style={{ backgroundColor: isSolid ? '#0f172a' : 'transparent', color: '#f8fafc', padding: '0.4rem 0', fontSize: '0.8rem', display: 'flex', justifyContent: 'center', textShadow: isSolid ? 'none' : '0 2px 4px rgba(0,0,0,0.8)', transition: 'background-color 0.3s ease' }}>
        <div style={{ width: '100%', padding: '0 3rem', display: 'flex', justifyContent: 'center', alignItems: 'center', maxWidth: '1600px', margin: '0 auto' }}>
          <div className="top-bar-features" style={{ display: 'flex', gap: '3rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', justifyContent: 'center' }}>🛡️ {language === 'en' ? 'CE Certification' : 'Certificación CE'}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', justifyContent: 'center' }}>✨ {language === 'en' ? '2-Year Warranty' : '2 Años Garantía'}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', justifyContent: 'center' }}>🚚 {language === 'en' ? 'Free 24h Shipping' : 'Envío 24h Gratis'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
