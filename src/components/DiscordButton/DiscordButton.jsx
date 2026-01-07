import React, { useState, useEffect } from 'react';
import './DiscordButton.css';

const DiscordButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const footer = document.getElementById('footer-section');
      
      // 1. Verifica se está no topo (Banner)
      const isAtTop = scrollY < 300;

      // 2. Verifica se chegou no Footer
      let isFooterInView = false;
      if (footer) {
        const rect = footer.getBoundingClientRect();
        // Se o topo do footer entrou na tela (com uma margem de segurança)
        if (rect.top <= window.innerHeight) {
          isFooterInView = true;
        }
      }

      // LÓGICA FINAL:
      // Só mostra se NÃO estiver no topo E NÃO estiver vendo o footer
      if (!isAtTop && !isFooterInView) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    // Verificação inicial
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div 
      className={`discord-float ${isVisible ? 'visible' : ''}`}
      onClick={() => window.open('https://discord.gg/3Whg8seuA5', '_blank')}
    >
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.84 1.7 15.68 15.68 0 0 0-4.128 0 12.04 12.04 0 0 0-.84-1.7 16.616 16.616 0 0 0-4.124 1.3 11.5 11.5 0 0 0-1.876 8.356c.94 1.45 2.52 2.378 4.102 2.38a10.87 10.87 0 0 0 1.238-2.028 7.394 7.394 0 0 1-2.016-.968c.174-.128.34-.266.5-.41a8.558 8.558 0 0 0 10.324 0c.164.144.33.282.5.41a7.394 7.394 0 0 1-2.016.968 10.87 10.87 0 0 0 1.24 2.028c1.58-.002 3.16-.93 4.1-2.38a11.49 11.49 0 0 0-1.874-8.356ZM8.678 14.812c-1.164 0-2.114-1.076-2.114-2.396 0-1.32.922-2.396 2.114-2.396 1.2 0 2.14 1.076 2.114 2.396 0 1.32-.916 2.396-2.114 2.396Zm6.644 0c-1.164 0-2.114-1.076-2.114-2.396 0-1.32.922-2.396 2.114-2.396 1.2 0 2.14 1.076 2.114 2.396 0 1.32-.916 2.396-2.114 2.396Z" 
          fill="#ff1f48" 
        />
      </svg>
    </div>
  );
};

export default DiscordButton;