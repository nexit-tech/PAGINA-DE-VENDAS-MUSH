import React, { useState } from 'react';
import { Check, ShieldCheck, Clock, Users, Save } from 'lucide-react';
import './PricingTabs.css';

const PricingTabs = () => {
  const [activeTab, setActiveTab] = useState('spot'); // 'spot' ou 'premium'

  // Dados dos Planos (Exatamente como você mandou)
  const plansData = {
    spot: [
      { duration: 'SEMANAL', price: '39,99', period: '/sem' },
      { duration: 'QUINZENAL', price: '59,99', period: '/15 dias' },
      { duration: 'MENSAL', price: '89,99', period: '/mês', popular: true },
    ],
    premium: [
      { duration: 'SEMANAL', price: '59,99', period: '/sem' },
      { duration: 'QUINZENAL', price: '120,00', period: '/15 dias' },
      { duration: 'MENSAL', price: '180,00', period: '/mês', popular: true },
    ]
  };

  // Features (Exatamente como você mandou)
  const features = {
    spot: [
      { text: "Máquina Spot", icon: <ZapIcon /> },
      { text: "Anti-AFK", icon: <ShieldCheck size={18} /> },
      { text: "Limite de Sessão", icon: <Clock size={18} /> },
      { text: "Save de Arquivos", icon: <Save size={18} /> },
      { text: "Sistema de Filas", icon: <Users size={18} /> },
    ],
    premium: [
      { text: "Máquina Spot Premium", icon: <ZapIcon /> },
      { text: "Anti-AFK", icon: <ShieldCheck size={18} /> },
      { text: "Limite de Sessão", icon: <Clock size={18} /> },
      { text: "Save de Arquivos", icon: <Save size={18} /> }, // Adicionei pq a VM tem 2TB
      { text: "Fila Prioritária", icon: <Users size={18} /> },
    ]
  };

  return (
    <div className="pricing-section">
      
      {/* O Toggle Switch (Botão de Troca) */}
      <div className="pricing-toggle-container">
        <div className="pricing-toggle">
          <button 
            className={`toggle-btn ${activeTab === 'spot' ? 'active' : ''}`}
            onClick={() => setActiveTab('spot')}
          >
            PLANOS SPOT
          </button>
          <button 
            className={`toggle-btn ${activeTab === 'premium' ? 'active' : ''}`}
            onClick={() => setActiveTab('premium')}
          >
            PLANOS PREMIUM
          </button>
        </div>
      </div>

      {/* Grid de Cards */}
      <div className="pricing-grid">
        {plansData[activeTab].map((plan, index) => (
          <div key={index} className={`price-card ${plan.popular ? 'popular-card' : ''} ${activeTab === 'premium' ? 'premium-border' : ''}`}>
            
            {plan.popular && <div className="popular-badge">MAIS VENDIDO</div>}

            <div className="card-header">
              <h3 className="plan-duration">{plan.duration}</h3>
              <div className="plan-price-box">
                <span className="currency">R$</span>
                <span className="value">{plan.price}</span>
                {/* <span className="period">{plan.period}</span> */} 
              </div>
            </div>

            <div className="divider"></div>

            <ul className="feature-list">
              {features[activeTab].map((feat, i) => (
                <li key={i}>
                  <span className="feat-icon">{feat.icon}</span>
                  {feat.text}
                </li>
              ))}
            </ul>

            <button className={`btn-subscribe ${activeTab === 'premium' ? 'btn-premium' : ''}`}>
              ASSINAR AGORA
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Ícone simples de raio
const ZapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

export default PricingTabs;