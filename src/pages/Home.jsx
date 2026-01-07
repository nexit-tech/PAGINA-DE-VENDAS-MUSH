import React from 'react';
import PageTransition from '../components/PageTransition/PageTransition'; // <--- Importe
import Banner from '../components/Banner/Banner';
import Features from '../components/Features/Features';
import AboutSection from '../components/AboutSection/AboutSection';
import PlansPreview from '../components/PlansPreview/PlansPreview';

const Home = () => {
  return (
    <PageTransition> {/* <--- Envolva TUDO aqui */}
      <Banner />
      <Features />
      <AboutSection />
      <PlansPreview />
    </PageTransition>
  );
};

export default Home;