import React from 'react';
import { Check, X, Zap, Crown } from 'lucide-react';
import './ComparisonTable.css';

const ComparisonTable = () => {
  return (
    <div className="comp-container">
      <div className="comp-wrapper">
        <table className="comp-table">
          
          {/* Cabeçalho da Tabela */}
          <thead>
            <tr>
              <th className="feature-header">Recursos & Specs</th>
              <th className="plan-col">
                <span className="plan-name">Spot Semanal</span>
                <span className="plan-price">R$ 39,99<small>/sem</small></span>
              </th>
              <th className="plan-col recommended">
                <div className="rec-badge">MAIS VENDIDO</div>
                <span className="plan-name">Spot Mensal</span>
                <span className="plan-price">R$ 89,99<small>/mês</small></span>
              </th>
              <th className="plan-col premium">
                <span className="plan-name">Premium VIP</span>
                <span className="plan-price">R$ 180,00<small>/mês</small></span>
              </th>
            </tr>
          </thead>

          {/* Corpo da Tabela */}
          <tbody>
            
            {/* Seção: Hardware */}
            <tr className="section-row"><td colSpan="4">HARDWARE</td></tr>
            <tr>
              <td className="feat-name"><Zap size={16} className="icon-gold"/> GPU Dedicada</td>
              <td>NVIDIA T4</td>
              <td className="rec-cell">NVIDIA T4</td>
              <td>NVIDIA T4</td>
            </tr>
            <tr>
              <td className="feat-name">Processador (vCPUs)</td>
              <td>22 Cores</td>
              <td className="rec-cell">22 Cores</td>
              <td>22 Cores</td>
            </tr>
            <tr>
              <td className="feat-name">Memória RAM</td>
              <td>22 GB</td>
              <td className="rec-cell">22 GB</td>
              <td>22 GB</td>
            </tr>

            {/* Seção: Experiência */}
            <tr className="section-row"><td colSpan="4">EXPERIÊNCIA</td></tr>
            <tr>
              <td className="feat-name">Tempo de Sessão</td>
              <td>4 Horas</td>
              <td className="rec-cell">6 Horas</td>
              <td>12 Horas+</td>
            </tr>
            <tr>
              <td className="feat-name">Armazenamento</td>
              <td>Temporário</td>
              <td className="rec-cell highlight-text">2TB Persistente</td>
              <td className="highlight-text">2TB Persistente</td>
            </tr>
            <tr>
              <td className="feat-name">Sistema de Fila</td>
              <td>Padrão</td>
              <td className="rec-cell">Padrão</td>
              <td className="premium-text">Zero Fila</td>
            </tr>

            {/* Seção: Suporte */}
            <tr className="section-row"><td colSpan="4">SUPORTE & EXTRAS</td></tr>
            <tr>
              <td className="feat-name">Salvar Jogos</td>
              <td><Check size={20} className="check-ok"/></td>
              <td className="rec-cell"><Check size={20} className="check-ok"/></td>
              <td><Check size={20} className="check-ok"/></td>
            </tr>
            <tr>
              <td className="feat-name">Suporte VIP</td>
              <td><X size={20} className="check-no"/></td>
              <td className="rec-cell"><X size={20} className="check-no"/></td>
              <td><Crown size={20} className="icon-crown"/> Prioritário</td>
            </tr>

            {/* Botões de Ação */}
            <tr className="action-row">
              <td></td>
              <td><button className="btn-buy">Assinar</button></td>
              <td className="rec-cell"><button className="btn-buy btn-rec">Assinar</button></td>
              <td><button className="btn-buy">Assinar</button></td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonTable;