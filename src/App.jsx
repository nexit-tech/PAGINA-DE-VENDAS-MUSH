// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion'; // <--- Importante

// Componentes Fixos
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import GlitchCursor from './components/GlitchCursor/GlitchCursor';
import DiscordButton from './components/DiscordButton/DiscordButton';

// Páginas
import Home from './pages/Home';
import PlansFull from './pages/PlansFull';

// --- SUB-COMPONENTE PARA GERENCIAR AS ROTAS E ANIMAÇÕES ---
const AnimatedRoutes = () => {
  const location = useLocation(); // Agora sabemos onde estamos

  return (
    // mode="wait": A página velha sai COMPLETA antes da nova entrar (evita bugs visuais)
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/planos" element={<PlansFull />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <GlitchCursor />
        <DiscordButton />
        
        <Header />
        
        {/* Aqui chamamos nosso gerenciador de rotas animadas */}
        <AnimatedRoutes />
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;