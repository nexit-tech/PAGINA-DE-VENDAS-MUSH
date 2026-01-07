import React from 'react';
import { Cpu, Zap, HardDrive, LayoutGrid } from 'lucide-react';
import './SpecsBanner.css';

const SpecsBanner = () => {
  return (
    <div className="specs-container">
      <div className="specs-header">
        <h3>ESPECIFICAÇÕES DA <span className="highlight">MÁQUINA</span></h3>
        <p>Todo plano roda nessa configuração de elite.</p>
      </div>
      
      <div className="specs-grid">
        <div className="spec-box">
          <Zap className="spec-icon" />
          <div className="spec-info">
            <span className="spec-label">GPU</span>
            <span className="spec-value">NVIDIA Tesla T4</span>
          </div>
        </div>

        <div className="spec-box">
          <Cpu className="spec-icon" />
          <div className="spec-info">
            <span className="spec-label">PROCESSADOR</span>
            <span className="spec-value">22 vCPUs Cascade Lake</span>
          </div>
        </div>

        <div className="spec-box">
          <LayoutGrid className="spec-icon" />
          <div className="spec-info">
            <span className="spec-label">MEMÓRIA RAM</span>
            <span className="spec-value">22 GB DDR4</span>
          </div>
        </div>

        <div className="spec-box">
          <HardDrive className="spec-icon" />
          <div className="spec-info">
            <span className="spec-label">ARMAZENAMENTO</span>
            <span className="spec-value">2 TB + Save Arquivos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecsBanner;