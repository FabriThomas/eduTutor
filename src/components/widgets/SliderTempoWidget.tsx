// ============================================================
// WIDGET: SliderTempoWidget (Linha do Tempo Interativa)
//
// Exibe uma linha do tempo navegável com um slider (range input).
// O aluno pode arrastar o controle para explorar eventos históricos.
//
// Formato dos dados esperado (array de TimelineData):
//   [{ year: "1990", desc: "Descrição do evento" }, ...]
// ============================================================

import React, { useState } from 'react';
import type { TimelineData } from '../../types';

interface SliderTempoWidgetProps {
  dados: TimelineData[];
  estilos: string;
}

export const SliderTempoWidget: React.FC<SliderTempoWidgetProps> = ({ dados, estilos }) => {
  const [idx, setIdx] = useState(0);

  if (!dados || !dados.length) return null;

  return (
    <div className={estilos || 'my-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm'}>
      {/* Controle deslizante */}
      <input
        type="range"
        min="0"
        max={dados.length - 1}
        value={idx}
        onChange={e => setIdx(Number(e.target.value))}
        className="w-full accent-indigo-600 bg-gray-200 rounded-lg cursor-pointer mb-2"
      />

      {/* Labels do intervalo de anos */}
      <div className="flex justify-between text-xs text-gray-400 font-bold mb-5 mt-2">
        <span>{dados[0].year}</span>
        <span>{dados[dados.length - 1].year}</span>
      </div>

      {/* Card do evento selecionado */}
      <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-center transition-all">
        <h4 className="text-xl font-black text-indigo-800 mb-2">{dados[idx].year}</h4>
        <p className="text-sm font-medium text-gray-700">{dados[idx].desc}</p>
      </div>
    </div>
  );
};
