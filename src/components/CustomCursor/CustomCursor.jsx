import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Função para mover o cursor
    const moveCursor = (e) => {
      const { clientX, clientY } = e;

      // O ponto segue exatamente o mouse
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      // O círculo tem um efeito "delay" feito via CSS ou keyframes, 
      // mas aqui vamos mover ele direto para garantir performance
      if (outlineRef.current) {
         // Pequeno ajuste para centralizar o círculo no mouse
         outlineRef.current.animate({
            transform: `translate3d(${clientX}px, ${clientY}px, 0)`
         }, { duration: 500, fill: "forwards" }); // O delay visual vem dessa animação suave
      }
    };

    // Detectar links e botões para efeito de hover
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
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

  return (
    <>
      <div ref={outlineRef} className={`cursor-outline ${hovered ? 'hovered' : ''}`} />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
};

export default CustomCursor;