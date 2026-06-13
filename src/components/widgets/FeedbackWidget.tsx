// ============================================================
// WIDGET: FeedbackWidget
//
// Exibe mensagem motivacional/corretiva gerada pela IA quando
// o aluno comete erros ou pede avaliação do seu desempenho.
// Inclui opções de resposta que enviam uma nova mensagem à IA.
//
// Formato dos dados esperado (array de strings):
//   [0] = Título do feedback
//   [1] = Mensagem de incentivo detalhada
//   [2..n] = Opções de resposta clicáveis (facultativo)
// ============================================================

import React, { useState } from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';

interface FeedbackWidgetProps {
  dados: string[];
  estilos: string;
  onAction: (acao: string, userText: string) => void;
  isLoading: boolean;
}

export const FeedbackWidget: React.FC<FeedbackWidgetProps> = ({
  dados,
  estilos,
  onAction,
  isLoading,
}) => {
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  if (!dados || dados.length < 2) return null;

  const [titulo, mensagem, ...opcoes] = dados;

  return (
    <div
      className={
        estilos ||
        'my-4 bg-gradient-to-br from-indigo-50/80 to-white border border-indigo-100 p-6 rounded-2xl shadow-sm'
      }
    >
      {/* Cabeçalho com ícone e mensagem principal */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
          <Sparkles size={24} className="animate-pulse" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-indigo-900 mb-1">{titulo}</h3>
          <p className="text-sm text-gray-700 leading-relaxed font-medium">{mensagem}</p>
        </div>
      </div>

      {/* Opções de resposta (se existirem) */}
      {opcoes.length > 0 && (
        <div className="mt-5 border-t border-indigo-100/65 pt-4">
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">
            Compartilhe o seu ponto de vista ou dúvida:
          </p>
          <div className="flex flex-col gap-2">
            {opcoes.map((opt, i) => (
              <button
                key={i}
                disabled={isLoading || selectedOpt !== null}
                onClick={() => {
                  setSelectedOpt(opt);
                  onAction(opt, `Opção de Feedback selecionada: "${opt}"`);
                }}
                className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
                  selectedOpt === opt
                    ? 'bg-indigo-600 border-indigo-700 text-white shadow-md scale-[1.02]'
                    : selectedOpt !== null
                    ? 'bg-gray-50 border-gray-100 text-gray-400 opacity-60'
                    : 'bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300'
                }`}
              >
                <span>{opt}</span>
                <ChevronRight
                  size={14}
                  className={selectedOpt === opt ? 'text-white' : 'text-indigo-400'}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
