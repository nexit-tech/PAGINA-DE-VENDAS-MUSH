import React from 'react';
import './PlansHero.css';

const PlansHero = () => {
  return (
    <section className="plans-hero">
      <div className="hero-glow"></div>
      <div className="hero-content">
        <span className="hero-badge">ARSENAL MUSH CLOUD</span>
        <h1 className="hero-title">
          ESCOLHA A SUA <br />
          <span className="highlight">MÁQUINA DE GUERRA</span>
        </h1>
        <p className="hero-subtitle">
          Compare os recursos e descubra qual plano oferece o poder de fogo 
          que você precisa para dominar o jogo.
        </p>
      </div>
    </section>
  );
};

export default PlansHero;