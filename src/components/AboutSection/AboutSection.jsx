import React, { useState, useEffect, useRef } from 'react';
import { ServerCrash, Zap, Box } from 'lucide-react'; 
// Importa o componente 3D (ele só será chamado se a gente mandar)
import Logo3D from './Logo3D';
import './AboutSection.css';

const AboutSection = () => {
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Cria um observador (vigia)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        // Se a seção apareceu na tela (ou está quase aparecendo)
        if (entry.isIntersecting) {
          setShouldLoad3D(true); // Autoriza o carregamento do 3D
          observer.disconnect(); // Pode parar de vigiar, já carregamos
        }
      },
      {
        // rootMargin: '200px' significa: "Carregue quando estiver a 200px de distância"
        // Assim, quando o usuário chegar lá, já vai estar quase pronto.
        rootMargin: '200px' 
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    // Adicionei a ref aqui para o observador saber onde olhar
    <section className="about-section" id="sobre" ref={sectionRef}>
      <div className="about-bg-elements"></div>

      <div className="about-container">
        
        {/* COLUNA DA ESQUERDA: TEXTO */}
        <div className="about-content">
          <h4 className="about-tagline">SOBRE NÓS</h4>
          <h2 className="about-title">
            O SEU laboratório <br /> NA <span className="highlight">NUVEM</span>
          </h2>
          
          <p className="about-intro">
            A Mush Cloud nasceu em 2025 para levar a virtualização a outro nível. 
            Nossa missão é clara: oferecer <strong>desempenho máximo</strong>, estabilidade e 
            liberdade total para que você possa criar, testar e inovar sem limites.
          </p>

          <div className="about-pillars">
            <div className="pillar-item">
              <ServerCrash className="pillar-icon" />
              <div>
                <h5>Infraestrutura Otimizada</h5>
                <p>Servidores leves, rápidos e confiáveis para qualquer projeto.</p>
              </div>
            </div>
            
            <div className="pillar-item">
              <Zap className="pillar-icon" />
              <div>
                <h5>Performance Real</h5>
                <p>Hardware potente (Tesla T4) sem limitações técnicas.</p>
              </div>
            </div>
            
            <div className="pillar-item">
              <Box className="pillar-icon" />
              <div>
                <h5>Controle Total</h5>
                <p>Liberdade para aprendizado, automação ou desenvolvimento.</p>
              </div>
            </div>
          </div>

          <blockquote className="about-quote">
            “Jogue. Experimente. Domine a nuvem. <span className="highlight">Tudo isso na sua mão.</span>”
          </blockquote>
          
          <p className="about-closing">
            A Mush Cloud não é apenas uma plataforma, é um <strong>ecossistema de possibilidades</strong>.
          </p>
        </div>

        {/* COLUNA DA DIREITA: 3D COM LAZY LOAD */}
        <div className="about-visual">
           {/* O brilho vermelho fica sempre lá para não ficar um buraco vazio */}
           <div className="logo-glow-effect"></div>
           
           <div className="model-wrapper">
              {/* O PULO DO GATO: Só renderiza o Logo3D se shouldLoad3D for verdadeiro */}
              {shouldLoad3D ? (
                <Logo3D />
              ) : (
                /* Enquanto não carrega, não mostra nada (ou pode por um loading simples se quiser) */
                <div style={{ width: '100%', height: '100%' }}></div>
              )}
           </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;