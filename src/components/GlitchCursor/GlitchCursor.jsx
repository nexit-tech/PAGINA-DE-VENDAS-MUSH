import React, { useEffect, useRef, useState } from 'react';
import './GlitchCursor.css';

const GlitchCursor = () => {
  const cursorRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      const { clientX, clientY } = e;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }
    };

    const handleMouseOver = (e) => {
      // Adicionei '.discord-float' aqui para reconhecer o botão do Discord
      const target = e.target;
      
      const isInteractive = 
        target.matches('a, button, input, textarea, [role="button"], .discord-float') ||
        target.closest('a, button, .discord-float');

      if (isInteractive) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // 1. SETA (Padrão)
  const ArrowSVG = () => (
    <svg 
      width="32" 
      height="32" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="cursor-icon arrow-icon"
    >
      <path 
        d="M4.5.79v22.42l6.56-6.57h9.29L4.5.79z" 
        fill="#ff1f48" /* Vermelho Mush */
      />
    </svg>
  );

  // 2. MÃOZINHA (Hover)
  const HandSVG = () => (
    <svg 
      width="40" 
      height="40" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="cursor-icon hand-icon"
    >
      <path 
        fill="#ff1f48" 
        stroke="#FFF6F7" 
        strokeWidth="1.5"
        strokeLinejoin="round" 
        d="M10 11V8.99c0-.88.59-1.64 1.44-1.86h.05A1.99 1.99 0 0 1 14 9.05V12v-2c0-.88.6-1.65 1.46-1.87h.05A1.98 1.98 0 0 1 18 10.06V13v-1.94a2 2 0 0 1 1.51-1.94h0A2 2 0 0 1 22 11.06V14c0 .6-.08 1.27-.21 1.97a7.96 7.96 0 0 1-7.55 6.48 54.98 54.98 0 0 1-4.48 0 7.96 7.96 0 0 1-7.55-6.48C2.08 15.27 2 14.59 2 14v-1.49c0-1.11.9-2.01 2.01-2.01h0a2 2 0 0 1 2.01 2.03l-.01.97v-10c0-1.1.9-2 2-2h0a2 2 0 0 1 2 2V11Z"
      />
    </svg>
  );

  return (
    <div ref={cursorRef} className="cursor-container">
      {hovered ? <HandSVG /> : <ArrowSVG />}
    </div>
  );
};

export default GlitchCursor;