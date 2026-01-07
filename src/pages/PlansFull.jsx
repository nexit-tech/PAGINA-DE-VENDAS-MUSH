import React, { useEffect } from 'react';
import PageTransition from '../components/PageTransition/PageTransition';
import PlansHero from '../components/planoscomponentes/PlansHero'; // Se não tiver esse arquivo, me avisa!
import SpecsBanner from '../components/planoscomponentes/SpecsBanner';
import PricingTabs from '../components/planoscomponentes/PricingTabs';

const PlansFull = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div style={{ backgroundColor: '#050505', minHeight: '100vh' }}>
        
        {/* 1. Título Impactante */}
        <PlansHero />

        {/* 2. Barra de Especificações (T4, CPU, RAM) */}
        <SpecsBanner />

        {/* 3. Área de Preços (Spot vs Premium) */}
        <PricingTabs />

      </div>
    </PageTransition>
  );
};

export default PlansFull;