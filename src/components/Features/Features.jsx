import React from 'react';
import { Cpu, Gem, ShieldCheck } from 'lucide-react'; // Adicionei 'Gem' para valor
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <Cpu size={48} strokeWidth={1.5} />,
      title: "PERFORMANCE BRUTA",
      desc: "Hardware de última geração overclockado para entregar o máximo de FPS."
    },
    {
      icon: <Gem size={48} strokeWidth={1.5} />,
      title: "CUSTO-BENEFÍCIO",
      desc: "A potência que você sonha com o preço que cabe no bolso. A melhor oferta do mercado."
    },
    {
      icon: <ShieldCheck size={48} strokeWidth={1.5} />,
      title: "BLINDAGEM TOTAL",
      desc: "Proteção Anti-DDoS avançada e Uptime garantido para seu projeto nunca cair."
    }
  ];

  return (
    <section className="features-section" id="funcionalidades">
      <div className="features-container">
        
        <div className="features-header">
          <h2 className="section-title">NÍVEL <span className="highlight">SUPERIOR</span></h2>
          <p className="section-subtitle">
            Projetado para quem busca poder de processamento extremo sem pagar uma fortuna.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="card-bg-glow"></div> {/* Efeito de luz de fundo */}
              <div className="icon-box">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;