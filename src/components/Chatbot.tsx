'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Chatbot() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{sender: 'user' | 'bot', text: string}[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      { sender: 'bot', text: language === 'en' ? 'Hello! How can I help you with our website today?' : '¡Hola! ¿En qué puedo ayudarte con nuestra web hoy?' }
    ]);
  }, [language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const keywords = ['precio', 'price', 'batería', 'battery', 'envío', 'shipping', 'garantía', 'warranty', 'mountain', 'fold', 'contacto', 'contact', 'peso', 'weight'];

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setInput('');
    
    setTimeout(() => {
      const lowerInput = userMessage.toLowerCase();
      const hasKeyword = keywords.some(k => lowerInput.includes(k));
      
      let botResponse = '';
      if (hasKeyword) {
        if (lowerInput.includes('precio') || lowerInput.includes('price')) {
          botResponse = language === 'en' ? 'The VeronMountain is 2,199€ and the VeronFold is 1,899€.' : 'La VeronMountain cuesta 2.199€ y la VeronFold 1.899€.';
        } else if (lowerInput.includes('bater') || lowerInput.includes('battery')) {
          botResponse = language === 'en' ? 'Both bikes have up to 80km range (60km for the Fold) and charge in 3-4 hours.' : 'Ambas bicis tienen hasta 80km de autonomía (60km para la Fold) y se cargan en 3-4 horas.';
        } else if (lowerInput.includes('envío') || lowerInput.includes('shipping') || lowerInput.includes('envio')) {
          botResponse = language === 'en' ? 'Shipping is free in 24 hours within the Peninsula.' : 'El envío es gratuito en 24 horas dentro de la Península.';
        } else if (lowerInput.includes('garant') || lowerInput.includes('warranty')) {
          botResponse = language === 'en' ? 'We offer a 2-year official warranty on all components.' : 'Ofrecemos 2 años de garantía oficial en todos los componentes.';
        } else if (lowerInput.includes('peso') || lowerInput.includes('weight')) {
          botResponse = language === 'en' ? 'The VeronMountain weighs 18kg and the VeronFold weighs 15kg.' : 'La VeronMountain pesa 18kg y la VeronFold pesa 15kg.';
        } else {
          botResponse = language === 'en' ? 'Please check the specific sections on our website for more details!' : '¡Por favor, consulta las secciones específicas en nuestra web para más detalles!';
        }
      } else {
        botResponse = language === 'en' 
          ? 'Sorry, I did not understand your request. Could you retype it?' 
          : 'Lo siento no he entendido su petición, ¿podría volver a escribirla?';
      }
      
      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 500);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Soporte Web"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '65px',
          height: '65px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary)',
          color: 'var(--btn-primary-text)',
          border: 'none',
          boxShadow: '0 4px 14px rgba(57, 255, 20, 0.5)',
          cursor: 'pointer',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease',
        }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M8 10h8"></path><path d="M8 14h4"></path></svg>
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '6rem',
          right: '2rem',
          width: '350px',
          height: '500px',
          backgroundColor: '#fff',
          borderRadius: 'var(--radius-lg)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid #e2e8f0',
          fontFamily: 'var(--font-sans)',
        }}>
          <div style={{ backgroundColor: '#0f172a', color: '#fff', padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--primary)', borderRadius: '50%', boxShadow: '0 0 8px var(--primary)' }}></div>
              <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Veron Web Support</span>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.5rem', lineHeight: 1 }}>&times;</button>
          </div>

          <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#f8fafc' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                <div style={{ 
                  backgroundColor: msg.sender === 'user' ? 'var(--primary)' : '#e2e8f0', 
                  color: msg.sender === 'user' ? '#000' : '#0f172a', 
                  padding: '1rem', 
                  borderRadius: msg.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0',
                  fontSize: '0.95rem',
                  lineHeight: '1.5',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                  fontWeight: msg.sender === 'user' ? '600' : '400'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem', backgroundColor: '#fff' }}>
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder={language === 'en' ? "Type a message..." : "Escribe un mensaje..."}
              style={{ flex: 1, padding: '0.8rem 1rem', borderRadius: '2rem', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem' }}
            />
            <button 
              onClick={handleSend}
              style={{ backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', border: 'none', borderRadius: '50%', width: '45px', height: '45px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
