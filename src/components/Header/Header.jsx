import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom'; 
import { MessageCircle } from 'lucide-react'; 
import './Header.css';

const Header = () => {
  const [showNav, setShowNav] = useState(false);
  const isNavigating = useRef(false); // <--- O SEGREDINHO (UseRef não espera renderizar)
  const location = useLocation();

  // --- EFEITO 1: TRANSIÇÃO DE PÁGINA ---
  useEffect(() => {
    // 1. SINAL VERMELHO: Avisa pro scroll parar de funcionar
    isNavigating.current = true;
    
    // 2. Recolhe a Navbar imediatamente
    setShowNav(false);

    // 3. Espera a animação de "recolher" acabar (600ms)
    const timer = setTimeout(() => {
      // SINAL VERDE: Libera o scroll
      isNavigating.current = false;
      
      const threshold = window.innerHeight - 150;
      
      // Lógica de Volta:
      if (location.pathname !== '/') {
        // Se for Planos (ou outra), a navbar desce de volta sempre
        setShowNav(true); 
      } else {
        // Se for Home, só desce se tiver rolado a tela
        setShowNav(window.scrollY > threshold);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [location]);

  // --- EFEITO 2: SCROLL NORMAL ---
  useEffect(() => {
    const handleScroll = () => {
      // Se estiver navegando (trocando de página), IGNORA o scroll
      if (isNavigating.current) return;

      const threshold = window.innerHeight - 150;
      
      if (location.pathname !== '/') {
        setShowNav(true);
      } else {
        setShowNav(window.scrollY > threshold);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  return (
    <div className={`header-container ${showNav ? 'visible' : ''}`}>
      <nav className="navbar-pill">
        
        <Link to="/" className="nav-brand">
          <img src="/logo.png" alt="Mushcloud Logo" className="brand-logo-img"/>
          <span className="brand-name">
            MUSH<span className="highlight">CLOUD</span>
          </span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Início</Link>
          <Link to="/planos" className="nav-link">Planos</Link>
        </div>

        <div className="nav-actions">
          <a 
            href="https://discord.gg/3Whg8seuA5" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-support"
          >
            <span className="support-text">Suporte</span>
            <div className="support-icon-bg">
                <MessageCircle size={18} />
            </div>
          </a>
        </div>

      </nav>
    </div>
  );
};

export default Header;