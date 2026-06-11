'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function SoportePage() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'contacto' | 'llamada'>('contacto');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = language === 'en' ? [
    { q: 'How much does the VeronMountain weigh?', a: 'The VeronMountain has an ultralight weight of only 18 kg, including the battery, thanks to its carbon fiber and aluminum alloy frame.' },
    { q: 'Can I transport the bike on a standard bike rack?', a: 'Yes, both the VeronMountain and the VeronFold (folded or unfolded) fit on most standard car and van bike racks.' },
    { q: 'What is the bike\'s warranty?', a: 'All our bikes include an official 2-year warranty covering the frame, electric motor, battery, and main components against manufacturing defects.' },
    { q: 'How does the electric motor maintenance work?', a: 'Veron Brushless motors do not require routine internal maintenance. We only advise keeping the outer area clean and checking the connections periodically. The official technical service handles any internal checks.' },
    { q: 'How long does it take to charge the battery?', a: 'With the included fast charger, a full charge from 0% to 100% takes approximately 3 to 4 hours depending on the battery model.' },
    { q: 'Do you offer financing?', a: 'Yes, we have flexible financing options up to 24 months interest-free (0% APR) with instant approval during the purchase process.' }
  ] : [
    { q: '¿Cuánto pesa la VeronMountain?', a: 'La VeronMountain tiene un peso ultraligero de solo 18 kg, incluyendo la batería, gracias a su cuadro de fibra de carbono y aleación de aluminio.' },
    { q: '¿Puedo transportar la bicicleta en un portabicis estándar?', a: 'Sí, tanto la VeronMountain como la VeronFold (plegada o sin plegar) encajan en la mayoría de portabicis estándar para coches y furgonetas.' },
    { q: '¿Qué garantía tiene la bicicleta?', a: 'Todas nuestras bicicletas incluyen una garantía oficial de 2 años que cubre el cuadro, el motor eléctrico, la batería y los componentes principales contra defectos de fabricación.' },
    { q: '¿Cómo funciona el mantenimiento del motor eléctrico?', a: 'Los motores Brushless de Veron no requieren mantenimiento interno rutinario. Solo aconsejamos mantener limpia la zona exterior y revisar las conexiones periódicamente. El servicio técnico oficial se encarga de cualquier revisión interna.' },
    { q: '¿Cuánto tarda en cargarse la batería?', a: 'Con el cargador rápido incluido, una carga completa desde 0% hasta 100% toma aproximadamente de 3 a 4 horas dependiendo del modelo de batería.' },
    { q: '¿Ofrecen financiación?', a: 'Sí, disponemos de opciones de financiación flexible hasta en 24 meses sin intereses (0% TAE) con aprobación en el acto durante el proceso de compra.' }
  ];

  const manuals = language === 'en' ? [
    { title: 'VeronMountain User Manual', size: 'PDF - 4.2 MB' },
    { title: 'VeronFold User Manual', size: 'PDF - 3.8 MB' },
    { title: 'General Maintenance Guide', size: 'PDF - 2.1 MB' },
    { title: 'Safe Charging Instructions', size: 'PDF - 1.5 MB' },
    { title: 'Full Technical Specifications', size: 'PDF - 1.2 MB' },
    { title: 'VeronFold Folding Instructions', size: 'PDF - 2.4 MB' }
  ] : [
    { title: 'Manual de Usuario VeronMountain', size: 'PDF - 4.2 MB' },
    { title: 'Manual de Usuario VeronFold', size: 'PDF - 3.8 MB' },
    { title: 'Guía de Mantenimiento General', size: 'PDF - 2.1 MB' },
    { title: 'Instrucciones de Carga Segura', size: 'PDF - 1.5 MB' },
    { title: 'Especificaciones Técnicas Completas', size: 'PDF - 1.2 MB' },
    { title: 'Instrucciones de Plegado VeronFold', size: 'PDF - 2.4 MB' }
  ];

  const videos = language === 'en' ? [
    { title: 'How to adjust the suspension', duration: '4:15' },
    { title: 'Battery Charging Guide', duration: '3:20' },
    { title: 'Basic Home Maintenance', duration: '8:45' },
    { title: 'Using the Digital Display', duration: '5:30' },
    { title: 'How to fold the VeronFold', duration: '2:10' },
    { title: 'E-bike tire replacement', duration: '12:05' }
  ] : [
    { title: 'Cómo ajustar la suspensión', duration: '4:15' },
    { title: 'Guía de Carga de Batería', duration: '3:20' },
    { title: 'Mantenimiento Básico en Casa', duration: '8:45' },
    { title: 'Uso del Display Digital', duration: '5:30' },
    { title: 'Cómo se pliega la VeronFold', duration: '2:10' },
    { title: 'Cambio de neumáticos e-bike', duration: '12:05' }
  ];

  return (
    <div style={{ backgroundColor: '#fff', color: '#0f172a', marginTop: '8rem' }}>
      
      {/* Cabecera de Página Simple (Opcional pero buena práctica de diseño) */}
      <section className="section-padding" style={{ backgroundColor: '#0f172a', color: '#fff', textAlign: 'center' }}>
        <h1 className="title-hero" style={{ margin: 0 }}>
          {language === 'en' ? 'Support Center' : 'Centro de Soporte'}
        </h1>
        <p style={{ color: 'var(--primary)', fontSize: '1.2rem', marginTop: '1rem', fontWeight: 'bold', letterSpacing: '1px' }}>
          {language === 'en' ? 'WE ARE HERE TO HELP' : 'ESTAMOS AQUÍ PARA AYUDARTE'}
        </p>
      </section>

      {/* 2. Bloques Superiores de Contacto Rápido */}
      <section className="section-padding" style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container grid-responsive-3" style={{ textAlign: 'center' }}>
          
          {/* Teléfono */}
          <div style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '0.5rem' }}>921 421 937</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {language === 'en' ? 'Mon - Fri: 9:00 - 18:00' : 'Lun - Vie: 9:00 - 18:00'}
            </div>
          </div>

          {/* Email */}
          <div style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '1.6rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '0.5rem' }}>info@veronbicycles.com</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {language === 'en' ? 'We reply in 24h' : 'Respondemos en 24h'}
            </div>
          </div>

          {/* Chat */}
          <div style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <button className="btn btn-primary" style={{ width: '100%', maxWidth: '200px', marginBottom: '0.5rem', padding: '1rem' }}>
              {language === 'en' ? 'Start Chat' : 'Iniciar Chat'}
            </button>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {language === 'en' ? 'Available now' : 'Disponible ahora'}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Sección Principal (Formulario y Preguntas Frecuentes) */}
      <section className="container section-padding">
        <div className="grid-responsive-2">
          
          {/* Columna Izquierda (Formulario) */}
          <div style={{ backgroundColor: '#fff', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0' }}>
            <h2 className="title-subsection" style={{ marginBottom: '0.5rem' }}>
              {language === 'en' ? 'Contact Us' : 'Contáctanos'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem' }}>
              {language === 'en' ? 'Fill out the form and we will reply as soon as possible' : 'Rellena el formulario y te responderemos lo antes posible'}
            </p>

            {/* Pestañas (Tabs) */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
              <button 
                onClick={() => setActiveTab('contacto')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', padding: '0.5rem 1rem', fontSize: '1.1rem', fontWeight: 'bold', color: activeTab === 'contacto' ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', borderBottom: activeTab === 'contacto' ? '3px solid var(--primary)' : '3px solid transparent', marginBottom: '-17px', transition: 'all 0.3s' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                {language === 'en' ? 'Contact' : 'Contacto'}
              </button>
              <button 
                onClick={() => setActiveTab('llamada')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', padding: '0.5rem 1rem', fontSize: '1.1rem', fontWeight: 'bold', color: activeTab === 'llamada' ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', borderBottom: activeTab === 'llamada' ? '3px solid var(--primary)' : '3px solid transparent', marginBottom: '-17px', transition: 'all 0.3s' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                {language === 'en' ? 'Request a Call' : 'Solicitar Llamada'}
              </button>
            </div>

            {/* Formulario */}
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem', color: '#475569' }}>
                  {language === 'en' ? 'Name' : 'Nombre'}
                </label>
                <input type="text" placeholder={language === 'en' ? 'Your name' : 'Tu nombre'} style={{ width: '100%', padding: '1rem', border: '1px solid #cbd5e1', borderRadius: 'var(--radius-sm)', fontSize: '1rem', backgroundColor: '#f8fafc' }} />
              </div>
              
              <div className="grid-responsive-2">
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem', color: '#475569' }}>Email</label>
                  <input type="email" placeholder="tu@email.com" style={{ width: '100%', padding: '1rem', border: '1px solid #cbd5e1', borderRadius: 'var(--radius-sm)', fontSize: '1rem', backgroundColor: '#f8fafc' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem', color: '#475569' }}>
                    {language === 'en' ? 'Phone' : 'Teléfono'}
                  </label>
                  <input type="tel" placeholder="600 000 000" style={{ width: '100%', padding: '1rem', border: '1px solid #cbd5e1', borderRadius: 'var(--radius-sm)', fontSize: '1rem', backgroundColor: '#f8fafc' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem', color: '#475569' }}>
                  {language === 'en' ? 'Message' : 'Mensaje'}
                </label>
                <textarea rows={5} placeholder={language === 'en' ? 'How can we help you?' : '¿En qué podemos ayudarte?'} style={{ width: '100%', padding: '1rem', border: '1px solid #cbd5e1', borderRadius: 'var(--radius-sm)', fontSize: '1rem', backgroundColor: '#f8fafc', resize: 'vertical' }}></textarea>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                {language === 'en' ? 'Send Message' : 'Enviar Mensaje'}
              </button>
            </form>
          </div>

          {/* Columna Derecha (Preguntas Frecuentes) */}
          <div style={{ paddingTop: '1rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>?</span> 
              {language === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {faqs.map((faq, i) => (
                <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-sm)', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                  <button 
                    onClick={() => toggleFaq(i)}
                    style={{ width: '100%', padding: '1.2rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: openFaq === i ? '#f8fafc' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', color: '#0f172a', textAlign: 'left' }}
                  >
                    {faq.q}
                    <span style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s', color: 'var(--primary)' }}>▼</span>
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
          </div>

        </div>
      </section>

      {/* 4. Sección de Recursos (Manuales y Vídeos) */}
      <section className="section-padding" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container grid-responsive-2">
          
          {/* Columna Izquierda (Manuales y Guías) */}
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              {language === 'en' ? 'Manuals and Guides' : 'Manuales y Guías'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {manuals.map((manual, i) => (
                <div key={i} style={{ backgroundColor: '#e2e8f0', padding: '1.5rem', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#cbd5e1'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}>
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '0.25rem' }}>{manual.title}</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{manual.size}</div>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#64748b' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </div>
              ))}
            </div>
          </div>

          {/* Columna Derecha (Videotutoriales) */}
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
              {language === 'en' ? 'Video Tutorials' : 'Videotutoriales'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {videos.map((video, i) => (
                <div key={i} style={{ backgroundColor: '#e2e8f0', padding: '1.5rem', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#cbd5e1'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}>
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '0.25rem' }}>{video.title}</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{video.duration}</div>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#64748b' }}><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. Banner de Servicio Técnico Oficial */}
      <section className="section-padding" style={{ backgroundColor: 'var(--primary)', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', maxWidth: '800px', margin: '0' }}>
          
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1.5rem' }}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
          
          <h2 className="title-hero" style={{ color: '#0f172a', marginBottom: '1rem', lineHeight: '1.1' }}>
            {language === 'en' ? 'Official Technical Service' : 'Servicio Técnico Oficial'}
          </h2>
          
          <p style={{ fontSize: '1.3rem', color: '#0f172a', marginBottom: '3rem', maxWidth: '600px', fontWeight: '500' }}>
            {language === 'en' 
              ? 'Our team of specialized technicians is available for maintenance, repairs and any technical questions about your Veron.'
              : 'Nuestro equipo de técnicos especializados está disponible para mantenimiento, reparaciones y cualquier consulta técnica sobre tu Veron.'}
          </p>
          
          <Link href="/contacto" className="btn-full-mobile" style={{ backgroundColor: '#fff', color: '#0f172a', padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: '900', borderRadius: 'var(--radius-sm)', textDecoration: 'none', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            {language === 'en' ? 'Contact Technical Service' : 'Contactar Servicio Técnico'}
          </Link>
        </div>

        {/* Marca de agua gigante */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', right: '-10%', top: '50%', transform: 'translateY(-50%)', width: '600px', height: '600px', zIndex: 1 }}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
      </section>

    </div>
  );
}
