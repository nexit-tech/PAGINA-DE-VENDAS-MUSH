import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom'; 
import './Footer.css';
import { Instagram } from 'lucide-react';

const Footer = () => {
  const canvasRef = useRef(null);
  const footerRef = useRef(null);
  const location = useLocation(); // Pra saber se estamos na Home

  // Função para Scroll Suave Inteligente
  const handleScrollToAbout = (e) => {
    // Se estivermos na home, prevenimos o comportamento padrão e scrollamos na mão
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById('sobre');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // Se não estiver na home, o link normal href="/#sobre" resolve
  };

  // --- Lógica de Partículas (Mantida igual) ---
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = footerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    const resize = () => {
      width = container.offsetWidth;
      height = container.offsetHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5; 
        this.vy = (Math.random() - 0.5) * 0.5; 
        this.size = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 31, 72, ${this.alpha})`; 
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const particleCount = width / 15; 
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, index) => {
        p.update();
        p.draw();
        for (let j = index; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 80) { 
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 31, 72, ${0.15 - distance/600})`; 
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <footer className="footer-section" id="footer-section" ref={footerRef}>
      <canvas ref={canvasRef} className="footer-canvas"></canvas>
      <div className="footer-divider"></div>
      
      <div className="footer-container">
        
        <div className="footer-brand">
          <h2 className="footer-logo">MUSHCLOUD</h2>
          <p className="footer-desc">
            Infraestrutura de alta performance para quem não aceita lag. 
            Domine a nuvem com a Mush Cloud.
          </p>
        </div>

        <nav className="footer-nav">
          
          {/* SEM "INÍCIO" AQUI */}
          
          {/* Link Sobre Nós com Scroll Inteligente */}
          <a href="/#sobre" onClick={handleScrollToAbout} className="footer-link">
            Sobre nós
          </a>
          
          <Link to="/planos" className="footer-link">Planos</Link>
          <Link to="/termos" className="footer-link">Termos de uso</Link>
          
          <div className="nav-separator"></div>

          <div className="social-group">
            <a 
              href="https://www.instagram.com/mush.cloud.enterprise?igsh=d20zNTVtMnNnd3J4&utm_source=qr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-btn instagram"
            >
              <Instagram size={22} />
            </a>

            <a 
              href="https://discord.gg/3Whg8seuA5" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-btn discord"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.84 1.7 15.68 15.68 0 0 0-4.128 0 12.04 12.04 0 0 0-.84-1.7 16.616 16.616 0 0 0-4.124 1.3 11.5 11.5 0 0 0-1.876 8.356c.94 1.45 2.52 2.378 4.102 2.38a10.87 10.87 0 0 0 1.238-2.028 7.394 7.394 0 0 1-2.016-.968c.174-.128.34-.266.5-.41a8.558 8.558 0 0 0 10.324 0c.164.144.33.282.5.41a7.394 7.394 0 0 1-2.016.968 10.87 10.87 0 0 0 1.24 2.028c1.58-.002 3.16-.93 4.1-2.38a11.49 11.49 0 0 0-1.874-8.356ZM8.678 14.812c-1.164 0-2.114-1.076-2.114-2.396 0-1.32.922-2.396 2.114-2.396 1.2 0 2.14 1.076 2.114 2.396 0 1.32-.916 2.396-2.114 2.396Zm6.644 0c-1.164 0-2.114-1.076-2.114-2.396 0-1.32.922-2.396 2.114-2.396 1.2 0 2.14 1.076 2.114 2.396 0 1.32-.916 2.396-2.114 2.396Z" />
              </svg>
            </a>
          </div>

        </nav>

      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Mushcloud. All rights reserved.</p>
        <p className="made-by">
         by nexit.tech
        </p>
      </div>
    </footer>
  );
};

export default Footer;