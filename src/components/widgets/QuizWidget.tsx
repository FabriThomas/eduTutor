// ============================================================
// WIDGET: QuizWidget
//
// Exibe uma pergunta de múltipla escolha interativa.
// As opções são embaralhadas a cada renderização para evitar
// que o aluno memorize a posição da resposta correta.
//
// Formato dos dados esperado (array de strings):
//   [0] = Pergunta
//   [1] = Resposta CORRETA
//   [2..n] = Respostas erradas
// ============================================================

import React, { useState, useEffect } from 'react';

type QuizOption = {
  text: string;
  isCorrect: boolean;
};

interface QuizWidgetProps {
  dados: string[];
  estilos: string;
}

export const QuizWidget: React.FC<QuizWidgetProps> = ({ dados, estilos }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<QuizOption[]>([]);

  useEffect(() => {
    if (!dados || dados.length < 2) return;

    // dados[1] é sempre a resposta correta
    const correct = dados[1];
    const opts: QuizOption[] = dados
      .slice(1)
      .map(opt => ({ text: opt, isCorrect: opt === correct }));

    // Embaralha as opções para distribuição aleatória
    setShuffledOptions(opts.sort(() => Math.random() - 0.5));
  }, [dados]);

  if (!dados || dados.length < 2) return null;

  return (
    <div className={estilos || 'my-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm'}>
      <h3 className="text-lg font-bold text-gray-800 mb-4">{dados[0]}</h3>
      <div className="space-y-2">
        {shuffledOptions.map((opt, i) => {
          // Define o estilo do botão com base no estado da seleção
          let btnClass = 'w-full text-left p-4 rounded-xl border font-medium transition-all shadow-sm ';

          if (selectedIdx === null) {
            btnClass += 'bg-white border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700';
          } else if (opt.isCorrect) {
            btnClass += 'bg-green-100 border-green-300 text-green-800';
          } else if (selectedIdx === i && !opt.isCorrect) {
            btnClass += 'bg-red-100 border-red-300 text-red-800';
          } else {
            btnClass += 'bg-gray-50 border-gray-100 text-gray-400 opacity-50';
          }

          return (
            <button
              key={i}
              disabled={selectedIdx !== null}
              onClick={() => setSelectedIdx(i)}
              className={btnClass}
            >
              {opt.text}
              {selectedIdx !== null && opt.isCorrect && (
                <span className="float-right font-bold text-green-700">✓ Correto</span>
              )}
              {selectedIdx === i && !opt.isCorrect && (
                <span className="float-right font-bold text-red-700">✗ Incorreto</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
