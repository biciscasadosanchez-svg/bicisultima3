'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { language } = useLanguage();

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = language === 'en' ? [
    { q: 'How much does the bike weigh?', a: 'The VeronMountain weighs only 18 kg, and the VeronFold 15 kg, both including the battery.' },
    { q: 'What is the warranty?', a: 'We offer a full 2-year official warranty for all components, including the motor and battery.' },
    { q: 'How does shipping work?', a: 'Shipping is completely free within 24 hours for the Peninsula, and 24-72 hours for the Islands.' },
    { q: 'Is financing available?', a: 'Yes, we offer interest-free installment payments up to 24 months through our financial partners.' },
    { q: 'What is the battery lifespan?', a: 'The premium lithium-ion batteries are designed to last over 1000 full charge cycles.' },
    { q: 'Can I use it if it rains?', a: 'Of course! All electronic components are sealed and have an IP65 water resistance certification.' },
    { q: 'Where do I find spare parts?', a: 'We have an extensive catalog of official spare parts in our Accessories section and through our technical support.' }
  ] : [
    { q: '¿Cuánto pesa la bicicleta?', a: 'La VeronMountain pesa solo 18 kg, y la VeronFold 15 kg, ambas incluyendo la batería.' },
    { q: '¿Qué garantía tiene?', a: 'Ofrecemos 2 años de garantía completa oficial para todos los componentes, incluido el motor y la batería.' },
    { q: '¿Cómo funciona el envío?', a: 'El envío es totalmente gratuito en 24 horas para la Península, y de 24-72 horas para las Islas.' },
    { q: '¿Hay financiación disponible?', a: 'Sí, ofrecemos pagos a plazos sin intereses hasta en 24 meses a través de nuestros partners financieros.' },
    { q: '¿Cuál es la vida útil de la batería?', a: 'Las baterías premium de iones de litio están diseñadas para durar más de 1000 ciclos de carga completos.' },
    { q: '¿Puedo usarla si llueve?', a: '¡Por supuesto! Todos los componentes electrónicos están sellados y cuentan con certificación de resistencia al agua IP65.' },
    { q: '¿Dónde encuentro repuestos?', a: 'Disponemos de un amplio catálogo de repuestos oficiales en nuestra sección de Accesorios y a través de nuestro soporte técnico.' }
  ];

  return (
    <div style={{ backgroundColor: '#fff', color: '#0f172a' }}>
      
      {/* 1. Hero Section */}
      <section style={{ 
        position: 'relative', 
        height: '90vh', 
        minHeight: '600px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: '#fff',
        textAlign: 'center',
        overflow: 'hidden'
      }}>
        <video 
          className="video-hero"
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src="https://videotourl.com/videos/1781015122656-0f1d7393-29c6-47fa-9f7d-1759ba327e7b.mp4" type="video/mp4" />
        </video>

        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '0 2rem' }}>
          <h1 className="title-hero">
            {language === 'en' ? 'FEEL YOUR ' : 'SIENTE TU '}<span style={{ color: 'var(--primary)' }}>{language === 'en' ? 'FREEDOM' : 'LIBERTAD'}</span>
          </h1>
          <p className="text-subtitle" style={{ maxWidth: '800px', margin: '0 auto 3rem auto', color: '#e2e8f0' }}>
            {language === 'en' 
              ? 'Discover our range of electric bikes. Premium design, extreme lightness, and guaranteed power.'
              : 'Descubre nuestra gama de bicicletas eléctricas. Diseño premium, ligereza extrema y potencia garantizada.'}
          </p>
          <div className="flex-responsive" style={{ justifyContent: 'center' }}>
            <Link href="#modelos" className="btn btn-primary btn-full-mobile" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
              {language === 'en' ? 'View Models' : 'Ver Modelos'}
            </Link>
            <Link href="/contacto" className="btn-full-mobile" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', border: '2px solid #fff', color: '#fff', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'background 0.3s' }}>
              📞 {language === 'en' ? 'Request a Call' : 'Solicitar Llamada'}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Franja Verde de Beneficios */}
      <section style={{ backgroundColor: '#064e3b', color: '#ffffff', padding: '3rem 2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
            {(language === 'en' ? [
              { title: 'Premium Quality', desc: 'Carbon & Aluminum' },
              { title: 'Range', desc: 'Up to 80km' },
              { title: 'Lightweight', desc: 'Easy Transport' },
              { title: '2-Year Warranty', desc: 'Total Peace of Mind' }
            ] : [
              { title: 'Calidad Premium', desc: 'Carbono y Aluminio' },
              { title: 'Autonomía', desc: 'Hasta 80km' },
              { title: 'Ligeras', desc: 'Fácil Transporte' },
              { title: '2 Años Garantía', desc: 'Tranquilidad Total' }
            ]).map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#ffffff' }}>{item.title}</span>
                <span style={{ fontSize: '1rem', color: '#d1fae5' }}>{item.desc}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.9rem', fontWeight: 'bold', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
            {language === 'en' 
              ? 'FREE Shipping throughout Spain | Peninsula: 24 hours | Islands: 24-72 hours'
              : 'Envío GRATIS en toda España | Península: 24 horas | Islas: 24-72 horas'}
          </div>
        </div>
      </section>

      {/* 3. Estadísticas de Confianza */}
      <section style={{ backgroundColor: '#fff', padding: '4rem 2rem', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {(language === 'en' ? [
            { stat: '2.500+', label: 'Satisfied Customers' },
            { stat: '4.9/5 ⭐', label: 'Average Rating' },
            { stat: '24h', label: 'Free Shipping' },
            { stat: '2 Years', label: 'Official Warranty' }
          ] : [
            { stat: '2.500+', label: 'Clientes Satisfechos' },
            { stat: '4.9/5 ⭐', label: 'Valoración Media' },
            { stat: '24h', label: 'Envío Gratis' },
            { stat: '2 Años', label: 'Garantía Oficial' }
          ]).map((item, i) => (
            <div key={i}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.5rem' }}>{item.stat}</div>
              <div style={{ color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Muestra de Modelos Principales */}
      <section id="modelos" className="container section-padding">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Collection 2026' : 'Colección 2026'}
          </p>
          <h2 className="title-section">
            {language === 'en' ? 'Find Your Perfect Bike' : 'Encuentre su Bicicleta Perfecta'}
          </h2>
          <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            {language === 'en' 
              ? 'Designed with Swiss precision and tested in the most demanding terrains to guarantee an unparalleled riding experience.'
              : 'Diseñadas con precisión suiza y probadas en los terrenos más exigentes para garantizar una experiencia de conducción inigualable.'}
          </p>
        </div>

        <div className="grid-responsive-2">
          {/* VeronMountain Card */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-lg)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '350px', backgroundColor: '#f8fafc', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '20px', left: '20px', backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', padding: '0.4rem 1rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: 'bold' }}>
                {language === 'en' ? 'MOST POPULAR' : 'MÁS POPULAR'}
              </div>
              <Link href="/veron-mountain">
                <img src="/images/veron-mountain.jpg" alt="VeronMountain" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '2rem', cursor: 'pointer' }} />
              </Link>
            </div>
            <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flex: 1, backgroundColor: '#fff' }}>
              <h3 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>VeronMountain</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                {language === 'en' ? 'Ultralight carbon fiber all-terrain bike.' : 'Bicicleta todoterreno de fibra de carbono ultraligera.'}
              </p>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                {(language === 'en' ? [
                  'Only 18 kg total weight', 
                  'Carbon fiber frame with aluminum alloy', 
                  'Full suspension with air shocks', 
                  'Up to 80km range with fast charging'
                ] : [
                  'Solo 18 kg de peso total', 
                  'Cuadro de fibra de carbono con aleación de aluminio', 
                  'Suspensión total con amortiguadores de aire', 
                  'Autonomía de hasta 80km con carga rápida'
                ]).map((feature, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '1.2rem', lineHeight: 1 }}>✓</span>
                    <span style={{ color: '#334155' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{language === 'en' ? 'From' : 'Desde'}</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: '900', lineHeight: 1 }}>2.199 €</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{language === 'en' ? 'VAT included' : 'IVA incluido'}</div>
                </div>
                <Link href="/veron-mountain" className="btn btn-primary" style={{ padding: '1rem 1.5rem' }}>
                  {language === 'en' ? 'View VeronMountain →' : 'Ver VeronMountain →'}
                </Link>
              </div>
            </div>
          </div>

          {/* VeronFold Card */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-lg)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '350px', backgroundColor: '#f8fafc', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '20px', left: '20px', backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', padding: '0.4rem 1rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: 'bold' }}>
                {language === 'en' ? 'LIGHTEST' : 'MÁS LIGERA'}
              </div>
              <Link href="/veron-fold">
                <img src="/images/veron-fold.jpg" alt="VeronFold" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '2rem', cursor: 'pointer' }} />
              </Link>
            </div>
            <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flex: 1, backgroundColor: '#fff' }}>
              <h3 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>VeronFold</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                {language === 'en' ? 'Foldable, urban, and extremely versatile.' : 'Plegable, urbana y extremadamente versátil.'}
              </p>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                {(language === 'en' ? [
                  'Ultra light weight of 15 kg', 
                  'Quick 3-step folding', 
                  'Silent Brushless motor for the city', 
                  'Urban range of up to 60km'
                ] : [
                  'Peso ultra ligero de 15 kg', 
                  'Plegado rápido en 3 pasos', 
                  'Motor Brushless silencioso para ciudad', 
                  'Autonomía urbana de hasta 60km'
                ]).map((feature, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '1.2rem', lineHeight: 1 }}>✓</span>
                    <span style={{ color: '#334155' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{language === 'en' ? 'From' : 'Desde'}</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: '900', lineHeight: 1 }}>1.899 €</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{language === 'en' ? 'VAT included' : 'IVA incluido'}</div>
                </div>
                <Link href="/veron-fold" className="btn btn-primary" style={{ padding: '1rem 1.5rem' }}>
                  {language === 'en' ? 'View VeronFold →' : 'Ver VeronFold →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Detalles de Calidad */}
      <section className="section-padding" style={{ 
        backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url("/images/calidad-detalle-bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#fff'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Designed for Life' : 'Diseñada para la Vida'}
            </p>
            <h2 className="title-section" style={{ color: '#fff' }}>
              {language === 'en' ? 'Quality in Every Detail' : 'Calidad en Cada Detalle'}
            </h2>
          </div>

          <div className="grid-responsive-2">
            {(language === 'en' ? [
              { img: 'https://images.unsplash.com/photo-1572013897725-d72b15743c68?auto=format&fit=crop&w=800&q=80', title: 'Carbon Fiber with Aluminum Alloy', desc: 'Aerospace materials to ensure maximum strength without additional weight.' },
              { img: 'https://images.unsplash.com/photo-1563200742-05459379e4d0?auto=format&fit=crop&w=800&q=80', title: 'Ergonomic Design', desc: 'Biomechanically designed saddle and handlebars for long and comfortable journeys.' },
              { img: 'https://images.unsplash.com/photo-1555529733-0e67056058ab?auto=format&fit=crop&w=800&q=80', title: 'High Capacity Battery', desc: 'Perfect integration into the frame with next-generation lithium cells.' }
            ] : [
              { img: 'https://images.unsplash.com/photo-1572013897725-d72b15743c68?auto=format&fit=crop&w=800&q=80', title: 'Fibra de Carbono con aleación de aluminio', desc: 'Materiales aeroespaciales para garantizar máxima resistencia sin peso adicional.' },
              { img: 'https://images.unsplash.com/photo-1563200742-05459379e4d0?auto=format&fit=crop&w=800&q=80', title: 'Diseño Ergonómico', desc: 'Sillín y manillar diseñados biomecánicamente para trayectos largos y confortables.' },
              { img: 'https://images.unsplash.com/photo-1555529733-0e67056058ab?auto=format&fit=crop&w=800&q=80', title: 'Batería de Alta Capacidad', desc: 'Integración perfecta en el cuadro con celdas de litio de última generación.' }
            ]).map((detail, i) => (
              <div key={i} style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <div style={{ backgroundImage: `url(${detail.img})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '100%', width: '100%' }}></div>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(15, 23, 42, 0.85)', padding: '2rem', color: '#fff', backdropFilter: 'blur(5px)' }}>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>{detail.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: '#cbd5e1' }}>{detail.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sección de Expertos */}
      <section className="section-padding" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="container grid-2-col" style={{ alignItems: 'center' }}>
          <div>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Expert Opinion' : 'Opinión de Expertos'}
            </p>
            <h2 className="title-section">
              {language === 'en' ? 'Recommended By Professionals' : 'Recomendada Por Profesionales'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.8' }}>
              {language === 'en' 
                ? 'Not only do our customers love VERON bikes. Industry experts, specialized magazines, and athletes recognize the technological superiority and attention to detail of each of our models.'
                : 'No solo nuestros clientes aman las bicicletas VERON. Expertos del sector del ciclismo, revistas especializadas y atletas reconocen la superioridad tecnológica y el cuidado en el detalle de cada uno de nuestros modelos.'}
            </p>
            <Link href="/blog" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
              {language === 'en' ? 'View Expert Testimonials' : 'Ver Testimonios de Expertos'}

            </Link>
          </div>
          
          <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { quote: "La relación peso-potencia de la VeronMountain es algo que no había visto en e-bikes de esta gama de precio. El cuadro de carbono marca una diferencia brutal.", name: "Alejandro Valverde", role: "Ciclista Profesional" },
              { quote: "Para entornos urbanos, el sistema de plegado rápido de la VeronFold es una obra maestra de la ingeniería. Imposible encontrar algo más práctico.", name: "Revista Urban Bike", role: "Publicación Especializada" },
              { quote: "La integración del motor y la batería es tan limpia que apenas parece una bicicleta eléctrica. La asistencia al pedaleo es natural y fluida.", name: "Tech & Ride", role: "Analistas de Movilidad" }
            ].map((expert, i) => (
              <div key={i} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--primary)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1rem', color: '#334155' }}>"{expert.quote}"</p>
                <div style={{ fontWeight: 'bold' }}>{expert.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{expert.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonios de Clientes */}
      <section className="container section-padding">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Testimonials' : 'Testimonios'}
          </p>
          <h2 className="title-section">
            {language === 'en' ? 'Stories of Freedom' : 'Historias de Libertad'}
          </h2>
          <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            {language === 'en' ? 'Discover how VERON has changed the way thousands of people move.' : 'Descubre cómo VERON ha cambiado la forma de moverse de miles de personas.'}
          </p>
        </div>

        <div className="grid-responsive-3">
          {(language === 'en' ? [
            { text: "Buying the VeronMountain was the best decision of the year. Weekends are pure adventure on the mountain without ending up exhausted.", name: "Carlos Martínez", loc: "Madrid, 34 years" },
            { text: "I use the VeronFold daily to go to the office. I fold it in 3 seconds, take it in the elevator and never arrive sweating. A marvel.", name: "Laura Sánchez", loc: "Barcelona, 28 years" },
            { text: "The 24h delivery service is real. The bike came assembled, the quality is premium and the range is exactly as promised.", name: "Javier Gómez", loc: "Valencia, 45 years" }
          ] : [
            { text: "Comprar la VeronMountain ha sido la mejor decisión del año. Los fines de semana son pura aventura en la montaña sin acabar destrozado.", name: "Carlos Martínez", loc: "Madrid, 34 años" },
            { text: "Uso la VeronFold a diario para ir a la oficina. La pliego en 3 segundos, la meto en el ascensor y nunca llego sudando. Una maravilla.", name: "Laura Sánchez", loc: "Barcelona, 28 años" },
            { text: "El servicio de entrega en 24h es real. La bici venía montada, la calidad es premium y la autonomía es tal cual prometen.", name: "Javier Gómez", loc: "Valencia, 45 años" }
          ]).map((review, i) => (
            <div key={i} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
              <div style={{ color: '#f59e0b', fontSize: '1.2rem', letterSpacing: '2px', marginBottom: '1rem' }}>★★★★★</div>
              <p style={{ fontStyle: 'italic', color: '#475569', marginBottom: '1.5rem', lineHeight: '1.6' }}>"{review.text}"</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{review.name}</div>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{review.loc}</div>
                </div>
                <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.8rem', fontWeight: 'bold', backgroundColor: '#ecfdf5', padding: '0.3rem 0.6rem', borderRadius: '1rem' }}>
                  ✓ {language === 'en' ? 'Verified' : 'Verificada'}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/opiniones" className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>
            {language === 'en' ? 'View more reviews →' : 'Ver más reseñas →'}
          </Link>
        </div>
      </section>

      {/* 8. Resumen de Ingeniería */}
      <section className="section-padding" style={{ backgroundColor: '#0f172a', color: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Specifications' : 'Especificaciones'}
            </p>
            <h2 className="title-section">
              {language === 'en' ? 'Precision Engineering' : 'Ingeniería de Precisión'}
            </h2>
            <p className="text-subtitle" style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
              {language === 'en' 
                ? 'Mathematically designed to optimize every watt of energy and every gram of weight.' 
                : 'Diseñadas matemáticamente para optimizar cada vatio de energía y cada gramo de peso.'}
            </p>
          </div>

          <div className="grid-responsive-3" style={{ textAlign: 'center' }}>
            {(language === 'en' ? [
              { value: '18 kg', label: 'VeronMountain Weight' },
              { value: '25 km/h', label: 'Max Speed' },
              { value: 'Up to 80 km', label: 'Range' },
              { value: '100 kg', label: 'Max Load' }
            ] : [
              { value: '18 kg', label: 'Peso VeronMountain' },
              { value: '25 km/h', label: 'Velocidad Máxima' },
              { value: 'Hasta 80 km', label: 'Autonomía' },
              { value: '100 kg', label: 'Carga Máxima' }
            ]).map((stat, i) => (
              <div key={i}>
                <div style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '0.5rem', lineHeight: '1', color: 'var(--primary)' }}>{stat.value}</div>
                <div style={{ color: '#94a3b8', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Tablas Comparativas */}
      <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Comparison' : 'Comparativa'}
            </p>
            <h2 className="title-section">
              {language === 'en' ? 'Why VERON?' : '¿Por Qué VERON?'}
            </h2>
            <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
              {language === 'en' ? 'Discover why our models lead the European e-bike market.' : 'Descubre por qué nuestros modelos lideran el mercado europeo de e-bikes.'}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {/* Tabla Mountain */}
            <div>
              <h3 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '2rem' }}>VeronMountain vs {language === 'en' ? 'Competition' : 'Competencia'}</h3>
              <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#0f172a', color: '#fff' }}>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold' }}>{language === 'en' ? 'Feature' : 'Característica'}</th>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', borderLeft: '1px solid #334155', borderRight: '1px solid #334155' }}>VeronMountain</th>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold' }}>{language === 'en' ? 'Average Competition' : 'Competencia Media'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(language === 'en' ? [
                      { f: 'Total Weight', v: '18 kg', c: '24+ kg' },
                      { f: 'Frame Material', v: 'Carbon + Aluminum', c: 'Aluminum Only' },
                      { f: 'Charge Time', v: '3 hours', c: '5-6 hours' },
                      { f: 'Components', v: 'High-End Shimano', c: 'Generic Components' },
                      { f: 'Max Range', v: 'Up to 80 km', c: '40-50 km' },
                      { f: 'Official Warranty', v: '2 Years', c: '1 Year' },
                      { f: 'Free 24h Shipping', v: 'Yes ✅', c: 'No ❌' }
                    ] : [
                      { f: 'Peso Total', v: '18 kg', c: '24+ kg' },
                      { f: 'Material del Cuadro', v: 'Carbono + Aluminio', c: 'Solo Aluminio' },
                      { f: 'Tiempo de carga', v: '3 horas', c: '5-6 horas' },
                      { f: 'Componentes', v: 'Shimano Alta Gama', c: 'Componentes Genéricos' },
                      { f: 'Autonomía máxima', v: 'Hasta 80 km', c: '40-50 km' },
                      { f: 'Garantía Oficial', v: '2 Años', c: '1 Año' },
                      { f: 'Envío Gratis 24h', v: 'Sí ✅', c: 'No ❌' }
                    ]).map((row, i) => (
                      <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '1.2rem 1.5rem', fontWeight: '600', color: '#334155' }}>{row.f}</td>
                        <td style={{ padding: '1.2rem 1.5rem', fontWeight: 'bold', borderLeft: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', color: '#0f172a' }}>{row.v}</td>
                        <td style={{ padding: '1.2rem 1.5rem', color: '#64748b' }}>{row.c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tabla Fold */}
            <div>
              <h3 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '2rem' }}>VeronFold vs {language === 'en' ? 'Competition' : 'Competencia'}</h3>
              <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#0f172a', color: '#fff' }}>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold' }}>{language === 'en' ? 'Feature' : 'Característica'}</th>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', borderLeft: '1px solid #334155', borderRight: '1px solid #334155' }}>VeronFold</th>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold' }}>{language === 'en' ? 'Average Competition' : 'Competencia Media'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(language === 'en' ? [
                      { f: 'Total Weight', v: '15 kg', c: '20+ kg' },
                      { f: 'Folding System', v: '3 Seconds Fast', c: 'Complex Manual' },
                      { f: 'Charge Time', v: '4 hours', c: '6-8 hours' },
                      { f: 'Folded Size', v: 'Ultracompact', c: 'Bulky' },
                      { f: 'Max Range', v: 'Up to 60 km', c: '30 km' },
                      { f: 'Official Warranty', v: '2 Years', c: '1 Year' },
                      { f: 'Free 24h Shipping', v: 'Yes ✅', c: 'No ❌' }
                    ] : [
                      { f: 'Peso Total', v: '15 kg', c: '20+ kg' },
                      { f: 'Sistema de Plegado', v: '3 Segundos Rápido', c: 'Manual Complejo' },
                      { f: 'Tiempo de carga', v: '4 horas', c: '6-8 horas' },
                      { f: 'Tamaño Plegada', v: 'Ultracompacta', c: 'Voluminosa' },
                      { f: 'Autonomía máxima', v: 'Hasta 60 km', c: '30 km' },
                      { f: 'Garantía Oficial', v: '2 Años', c: '1 Año' },
                      { f: 'Envío Gratis 24h', v: 'Sí ✅', c: 'No ❌' }
                    ]).map((row, i) => (
                      <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '1.2rem 1.5rem', fontWeight: '600', color: '#334155' }}>{row.f}</td>
                        <td style={{ padding: '1.2rem 1.5rem', fontWeight: 'bold', borderLeft: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', color: '#0f172a' }}>{row.v}</td>
                        <td style={{ padding: '1.2rem 1.5rem', color: '#64748b' }}>{row.c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Preguntas Frecuentes */}
      <section className="container section-padding" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}
          </p>
          <h2 className="title-section" style={{ margin: '0' }}>
            {language === 'en' ? 'We Resolve Your Doubts' : 'Resolvemos Sus Dudas'}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <button 
                onClick={() => toggleFaq(i)}
                style={{ width: '100%', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: openFaq === i ? '#f8fafc' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', color: '#0f172a', textAlign: 'left' }}
              >
                {faq.q}
                <span style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>▼</span>
              </button>
              {openFaq === i && (
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', background: '#f8fafc', color: 'var(--text-muted)' }}>
                  <hr style={{ borderTop: '1px solid #e2e8f0', borderBottom: 'none', margin: '0 0 1rem 0' }} />
                  <p style={{ margin: 0, lineHeight: '1.6' }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a href="#" className="btn btn-secondary" style={{ padding: '1rem 2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>📄</span> Descargar Catálogo Completo
          </a>
        </div>
      </section>

      {/* 12. Garantía y Servicio Técnico */}
      <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>Tranquilidad Total</p>
            <h2 className="title-section">Garantía y Servicio Técnico</h2>
            <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>Nuestro compromiso no termina con la venta. Estaremos contigo en cada pedaleada.</p>
          </div>

          <div className="grid-responsive-3" style={{ marginBottom: '4rem' }}>
            {[
              { title: '2 Años de Garantía', text: 'Cobertura oficial completa contra defectos de fabricación.' },
              { title: 'Servicio Técnico Nacional', text: 'Red de talleres certificados en todas las provincias de España.' },
              { title: 'Recogida Gratuita', text: 'Si hay algún problema, la recogemos en tu casa sin coste.' },
              { title: 'Respuesta en 48h', text: 'Compromiso de revisión y diagnóstico en tiempo récord.' }
            ].map((item, i) => (
              <div key={i} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#0f172a' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', margin: 0, lineHeight: '1.5' }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#fff', border: '2px solid #e2e8f0', borderRadius: 'var(--radius-lg)', padding: '2rem 3rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>¿Tiene alguna duda sobre la garantía?</div>
            <a href="tel:+34921421937" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: '#0f172a' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <span style={{ fontSize: '2rem', fontWeight: '900' }}>+34 921 421 937</span>
            </a>
          </div>
        </div>
      </section>

      {/* 13. Llamada a la Acción Final */}
      <section className="section-padding" style={{ backgroundColor: '#064e3b', color: '#fff', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="title-hero">{language === 'en' ? 'Ready to Feel Freedom?' : '¿Listo para Sentir la Libertad?'}</h2>
          <p className="text-subtitle" style={{ marginBottom: '3rem', color: '#d1fae5' }}>
            {language === 'en' 
              ? 'Join thousands of cyclists who have already revolutionized the way they move. Your next adventure starts today.'
              : 'Únete a miles de ciclistas que ya han revolucionado su forma de moverse. Tu próxima aventura empieza hoy.'}
          </p>
          <div className="flex-responsive" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
            <Link href="/veron-mountain" className="btn-full-mobile" style={{ backgroundColor: '#fff', color: 'var(--primary)', padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: 'var(--radius-sm)', textDecoration: 'none', transition: 'transform 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {language === 'en' ? 'Buy Now →' : 'Comprar Ahora →'}
            </Link>
            <Link href="/contacto" className="btn-full-mobile" style={{ backgroundColor: 'transparent', border: '2px solid #fff', color: '#fff', padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: 'var(--radius-sm)', textDecoration: 'none', transition: 'background 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {language === 'en' ? 'Request Call' : 'Solicitar Llamada'}
            </Link>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 'bold' }}>
            Posibilidad de financiación al 0% TAE disponible. Aprobación en el acto.
          </p>
        </div>
      </section>

    </div>
  );
}
