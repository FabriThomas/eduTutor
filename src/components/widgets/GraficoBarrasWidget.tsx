// ============================================================
// WIDGET: GraficoBarrasWidget
//
// Renderiza um gráfico de barras verticais com eixo Y automático.
// Cada barra recebe uma cor diferente da paleta pré-definida.
// Ao passar o mouse, exibe o valor numérico de cada barra.
//
// Formato dos dados esperado (array de ChartBarData):
//   [{ label: "Rótulo", value: 85 }, ...]
// ============================================================

import React from 'react';
import type { ChartBarData } from '../../types';

interface GraficoBarrasWidgetProps {
  dados: ChartBarData[];
  estilos: string;
}

// Paleta de cores ciclicamente aplicada às barras
const BAR_COLORS = [
  'bg-indigo-500 hover:bg-indigo-400',
  'bg-blue-500 hover:bg-blue-400',
  'bg-emerald-500 hover:bg-emerald-400',
  'bg-amber-500 hover:bg-amber-400',
  'bg-rose-500 hover:bg-rose-400',
];

export const GraficoBarrasWidget: React.FC<GraficoBarrasWidgetProps> = ({ dados, estilos }) => {
  if (!dados || !dados.length) return null;

  // Calcula escala do eixo Y arredondada para o próximo múltiplo de 10
  const maxVal = Math.max(...dados.map(d => d.value), 10);
  const scaleMax = Math.ceil(maxVal / 10) * 10;
  const ticks = [scaleMax, Math.round(scaleMax * 0.66), Math.round(scaleMax * 0.33), 0];

  return (
    <div className={estilos}>
      <div className="relative flex h-[180px] pt-4 pb-6 pl-8 pr-2">

        {/* Eixo Y: rótulos de valores */}
        <div className="absolute left-0 top-4 bottom-6 w-8 flex flex-col justify-between text-[10px] font-bold text-gray-400">
          {ticks.map((tick, i) => (
            <span key={i} className="text-right pr-2 relative -top-2">{tick}</span>
          ))}
        </div>

        {/* Linhas de grade horizontal (dashed) */}
        <div className="absolute left-8 right-2 top-4 bottom-6 flex flex-col justify-between select-none pointer-events-none">
          {ticks.map((_, i) => (
            <div key={i} className="w-full border-b border-gray-100 border-dashed" />
          ))}
        </div>

        {/* Barras */}
        <div className="relative flex items-end w-full h-full gap-2 md:gap-4 overflow-x-auto z-10 pl-2">
          {dados.map((barra, i) => {
            const color = BAR_COLORS[i % BAR_COLORS.length];
            // Garante mínimo de 5% de altura para barras com valor 0
            const heightPercent = Math.max(5, (barra.value / scaleMax) * 100);

            return (
              <div
                key={i}
                className="flex flex-col items-center flex-1 min-w-[50px] h-full justify-end group"
              >
                {/* Tooltip com valor ao hover */}
                <span className="text-[11px] font-bold text-gray-600 mb-2 bg-white/90 px-2 py-0.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8">
                  {barra.value}
                </span>

                {/* Barra propriamente dita */}
                <div
                  className={`w-full rounded-t-lg transition-all duration-1000 ease-out shadow-sm ${color}`}
                  style={{ height: `${heightPercent}%` }}
                />

                {/* Rótulo abaixo da barra */}
                <span
                  className="text-[10px] font-semibold text-gray-500 mt-2 truncate w-full text-center px-1 absolute -bottom-6"
                  title={barra.label}
                >
                  {barra.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
