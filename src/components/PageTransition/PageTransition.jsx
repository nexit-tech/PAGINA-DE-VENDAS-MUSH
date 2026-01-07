// src/components/PageTransition/PageTransition.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}     // Como a página começa (invisível)
      animate={{ opacity: 1 }}     // Como ela fica (visível)
      exit={{ opacity: 0 }}        // Como ela sai (faded out)
      transition={{ duration: 0.5, ease: "easeInOut" }} // Tempo da animação (0.5s)
      style={{ width: '100%' }} // Garante que ocupe o espaço correto
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;