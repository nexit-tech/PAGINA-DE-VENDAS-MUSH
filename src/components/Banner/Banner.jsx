import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import logoImg from '../../assets/logo.png'; // Caminho da sua logo
import './Banner.css';

const Banner = () => {
  const bannerRef = useRef(null);
  const canvasRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);

  // --- CONFIGURAÇÃO DAS PARTÍCULAS (CANVAS) ---
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    // Ajuste de DPI e Tamanho
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles(); // Recria as partículas ao redimensionar
    };
    
    // Classe da Partícula
    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1; // Velocidade base X
        this.vy = (Math.random() - 0.5) * 1; // Velocidade base Y
        this.size = Math.random() * 2 + 1;
        // Densidade para física (algumas são mais leves e são empurradas mais longe)
        this.density = (Math.random() * 30) + 1; 
      }

      update() {
        // Movimento natural
        this.x += this.vx;
        this.y += this.vy;

        // Rebater nas bordas
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // --- LÓGICA DE REPULSÃO DO MOUSE (Adicionada) ---
        if (mouse.x != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          const forceDistance = 150; // Raio de repulsão

          if (distance < forceDistance) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (forceDistance - distance) / forceDistance;
            
            // Empurra a partícula na direção oposta ao mouse
            // Multiplicado pela densidade para dar efeito orgânico
            const directionX = forceDirectionX * force * this.density;
            const directionY = forceDirectionY * force * this.density;

            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 31, 72, 0.6)'; // Vermelho Mush
        ctx.fill();
      }
    }

    // Inicializa Partículas
    const initParticles = () => {
      particles = [];
      // Aumentei MUITO a quantidade: área da tela / 9000
      // Em 1920x1080 isso dá ~230 partículas (o dobro do anterior)
      const particleCount = (width * height) / 9000; 
      
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    window.addEventListener('resize', resize);
    resize(); // Chama a primeira vez

    // Loop de Animação
    let mouse = { x: null, y: null };
    
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p, index) => {
        p.update();
        p.draw();

        // Conectar linhas (Reduzi a distância para 100px para não poluir já que tem mais partículas)
        for (let j = index; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) { 
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 31, 72, ${1 - distance / 100})`;
            ctx.lineWidth = 0.5; // Linha mais fina para ficar elegante
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };
    animate();

    // Rastrear mouse
    const handleMouseMove = (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
        mouse.x = null;
        mouse.y = null;
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // --- ANIMAÇÕES GSAP (Mantiquei igual) ---
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(logoRef.current, 
      { scale: 0.5, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: "power3.out" }
    )
    .fromTo(textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=1"
    );

    gsap.to(logoRef.current, {
        y: 15,
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });

  }, []);

  return (
    <section className="banner-tech-container" ref={bannerRef}>
      <canvas ref={canvasRef} className="tech-canvas"></canvas>
      <div className="vignette-overlay"></div>

      <div className="banner-content-wrapper">
        <div className="logo-wrapper" ref={logoRef}>
            <div className="logo-glow"></div>
            <img src={logoImg} alt="Mush Cloud Logo" className="hero-logo" />
        </div>

        <div className="text-content" ref={textRef}>
            <h1 className="tech-title">MUSHCLOUD</h1>
            <p className="tech-subtitle">
                JOGUE. EXPERIMENTE. <span className="highlight-text">DOMINE A NUVEM.</span>
            </p>
        </div>
      </div>
    </section>
  );
};

export default Banner;