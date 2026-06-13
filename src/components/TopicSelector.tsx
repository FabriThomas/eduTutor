// ============================================================
// COMPONENTE: TopicSelector
//
// Tela inicial do app. Apresenta tópicos sugeridos e
// um campo de texto livre para o aluno escolher o tema de estudo.
// Também oferece o botão de Demo para apresentação dos widgets.
// ============================================================

import React, { useState } from 'react';
import { BookOpen, ChevronRight, Sparkles, Send } from 'lucide-react';

interface TopicSelectorProps {
  onSelectTopic: (topic: string) => void;
  onStartDemo: () => void;
}

// Tópicos pré-definidos exibidos como atalhos
const SUGGESTED_TOPICS = [
  'Revolução Industrial',
  'Energias Renováveis',
  'A origem da Internet',
];

export const TopicSelector: React.FC<TopicSelectorProps> = ({
  onSelectTopic,
  onStartDemo,
}) => {
  const [topicInput, setTopicInput] = useState('');

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gray-50/50">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center w-full max-w-sm">

        {/* Ícone decorativo */}
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <BookOpen size={32} />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2 tracking-tight">
          O que vamos aprender?
        </h2>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Escolha um tema ou digite o seu para começarmos um plano de estudos
          personalizado com dados da web em tempo real.
        </p>

        {/* Tópicos sugeridos */}
        <div className="space-y-3 mb-6">
          {SUGGESTED_TOPICS.map(topic => (
            <button
              key={topic}
              onClick={() => onSelectTopic(topic)}
              className="w-full bg-gray-50 border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700 font-semibold py-3.5 px-4 rounded-xl transition-all shadow-sm text-left flex justify-between items-center group"
            >
              <span>{topic}</span>
              <ChevronRight
                size={18}
                className="text-gray-400 group-hover:text-indigo-500 transition-colors"
              />
            </button>
          ))}

          {/* Botão de demonstração de widgets */}
          <button
            onClick={onStartDemo}
            className="w-full bg-indigo-50 border border-indigo-200 hover:border-indigo-400 hover:bg-indigo-100 text-indigo-800 font-bold py-3.5 px-4 rounded-xl transition-all shadow-sm text-left flex justify-between items-center group mt-2"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600 group-hover:animate-pulse" />
              <span>Tutorial: Demo de Todos os Widgets</span>
            </div>
            <ChevronRight
              size={18}
              className="text-indigo-400 group-hover:text-indigo-600 transition-colors"
            />
          </button>
        </div>

        {/* Divisor "ou" */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-400">ou digite o seu</span>
          </div>
        </div>

        {/* Campo de entrada livre */}
        <form
          onSubmit={e => {
            e.preventDefault();
            if (topicInput.trim()) onSelectTopic(topicInput.trim());
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={topicInput}
            onChange={e => setTopicInput(e.target.value)}
            placeholder="Ex: Teoria da Relatividade"
            className="flex-1 bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 rounded-xl py-3 px-4 outline-none transition-all text-[15px]"
          />
          <button
            type="submit"
            disabled={!topicInput.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors shadow-sm"
            aria-label="Iniciar estudo"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};
