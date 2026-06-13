// ============================================================
// MOTOR DE RENDERIZAÇÃO: ElementRenderer
//
// É o "switch" central da arquitetura SDUI.
// Recebe um ParsedItem (resultado do parser) e decide qual
// componente React deve ser renderizado para ele.
//
// Adicionar um novo widget? Basta:
//   1. Criar o componente em src/components/widgets/
//   2. Importá-lo aqui
//   3. Adicionar um novo case no switch
// ============================================================

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { QuizWidget } from './widgets/QuizWidget';
import { SliderTempoWidget } from './widgets/SliderTempoWidget';
import { GraficoBarrasWidget } from './widgets/GraficoBarrasWidget';
import { FeedbackWidget } from './widgets/FeedbackWidget';
import type { ParsedItem, ChartBarData, TimelineData } from '../types';

interface ElementRendererProps {
  item: ParsedItem;
  index: number;
  isLoading: boolean;
  onAction: (acao: string, userText?: string) => void;
}

export const ElementRenderer: React.FC<ElementRendererProps> = ({
  item,
  index,
  isLoading,
  onAction,
}) => {
  // Texto puro: renderiza como span inline
  if (item.tipo === 'texto') {
    if (!item.conteudo.trim()) return null;
    return (
      <span key={index} className="text-gray-700 leading-relaxed text-[15px]">
        {item.conteudo}
      </span>
    );
  }

  const { componente, dados, estilos, acao } = item;

  switch (componente) {
    case 'Titulo':
      return <h2 key={index} className={estilos}>{dados as string}</h2>;

    case 'Texto':
      return <p key={index} className={estilos}>{dados as string}</p>;

    case 'Botao': {
      // Aplica fallback de estilos caso o LLM não envie classes suficientes
      const btnClasses =
        estilos.length > 10
          ? estilos
          : 'w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl mt-2 transition-colors shadow-md flex justify-between items-center';
      return (
        <button
          key={index}
          className={btnClasses}
          onClick={() => acao && onAction(acao, dados as string)}
          disabled={isLoading}
        >
          <span>{dados as string}</span>
          <ChevronRight size={18} className="opacity-70 inline-block ml-2" />
        </button>
      );
    }

    case 'Imagem':
      return (
        <img
          key={index}
          src={dados as string}
          alt="Conteúdo educacional gerado pelo tutor"
          className={estilos}
          referrerPolicy="no-referrer"
        />
      );

    case 'CaixaDestaque':
      return (
        <div key={index} className={estilos}>
          {dados as string}
        </div>
      );

    case 'Quiz':
      return <QuizWidget key={index} dados={dados as string[]} estilos={estilos} />;

    case 'Feedback':
      return (
        <FeedbackWidget
          key={index}
          dados={dados as string[]}
          estilos={estilos}
          onAction={(a, t) => onAction(a, t)}
          isLoading={isLoading}
        />
      );

    case 'SliderTempo':
      return (
        <SliderTempoWidget key={index} dados={dados as TimelineData[]} estilos={estilos} />
      );

    case 'GraficoBarras':
      return (
        <GraficoBarrasWidget key={index} dados={dados as ChartBarData[]} estilos={estilos} />
      );

    default:
      // Exibe aviso em desenvolvimento caso o LLM use um componente desconhecido
      return (
        <div key={index} className="text-red-500 text-sm border border-red-200 p-2 rounded my-2">
          ⚠️ Componente desconhecido: <code>{componente}</code>
        </div>
      );
  }
};
