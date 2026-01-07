import React from 'react';
import { Link } from 'react-router-dom'; // <--- Importante: Importando Link
import { Check, Cpu, HardDrive, Zap, ArrowRight } from 'lucide-react';
import './PlansPreview.css';

const PlansPreview = () => {
  const vmSpecs = {
    gpu: "NVIDIA Tesla T4",
    cpu: "22 vCPUs Cascade Lake",
    ram: "22GB DDR4 RAM",
    storage: "2TB SSD Storage"
  };

  const plans = [
    {
      type: "SPOT",
      duration: "SEMANAL",
      price: "39,99",
      features: [
        "Acesso à Máquina T4",
        "Sessões com Limite",
        "Save de Arquivos",
        "Sistema de Filas Spot"
      ],
      isPremium: false
    },
    {
      type: "SPOT",
      duration: "MENSAL",
      price: "89,99",
      features: [
        "Melhor Custo-Benefício",
        "2TB para seus Jogos",
        "Anti-AFK Ativo",
        "Acesso via Parsec/Moonlight"
      ],
      highlight: true,
      isPremium: false
    },
    {
      type: "PREMIUM",
      duration: "MENSAL",
      price: "180,00",
      features: [
        "Prioridade Máxima",
        "Sessões Estendidas",
        "Sem Fila",
        "Suporte VIP 24/7"
      ],
      isPremium: true
    }
  ];

  return (
    <section className="plans-section" id="planos">
      <div className="plans-bg-glow"></div>
      
      <div className="plans-container">
        
        <div className="plans-header">
          <h2 className="plans-title">ESCOLHA SEU <span className="highlight">ARSENAL</span></h2>
          <p className="plans-subtitle">
            Poder de processamento bruto na nuvem. Cancele quando quiser.
          </p>
          
          <div className="specs-bar">
            <div className="spec-item"><Zap size={18} /> {vmSpecs.gpu}</div>
            <div className="spec-separator">/</div>
            <div className="spec-item"><Cpu size={18} /> {vmSpecs.cpu}</div>
            <div className="spec-separator">/</div>
            <div className="spec-item"><HardDrive size={18} /> {vmSpecs.storage}</div>
          </div>
        </div>

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`plan-card ${plan.isPremium ? 'premium-card' : ''} ${plan.highlight ? 'highlight-card' : ''}`}
            >
              <div className="plan-badge">
                {plan.type}
              </div>

              <h3 className="plan-duration">{plan.duration}</h3>
              
              <div className="plan-price">
                <span className="currency">R$</span>
                {plan.price}
              </div>

              <div className="plan-divider"></div>

              <ul className="plan-features">
                {plan.features.map((feat, i) => (
                  <li key={i}>
                    <Check size={16} className="check-icon" /> 
                    {feat}
                  </li>
                ))}
              </ul>

              <button className="btn-plan">
                ASSINAR AGORA
              </button>
            </div>
          ))}
        </div>

        {/* --- O BOTÃO AGORA USA LINK --- */}
        <div className="plans-footer">
          <Link to="/planos" className="btn-view-all">
            VER TABELA COMPLETA <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default PlansPreview;