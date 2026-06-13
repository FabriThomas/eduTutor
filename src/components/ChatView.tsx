// ============================================================
// COMPONENTE: ChatView
//
// Exibe a conversa entre o aluno e o tutor IA.
// Inclui:
//   - Lista de mensagens (bolhas user/AI)
//   - Indicador de carregamento animado
//   - Barra de ações rápidas para solicitar widgets
//   - Campo de texto para envio de mensagens
// ============================================================

import React, { useRef, useEffect, useState } from 'react';
import { Loader2, Layers, Sparkles, Send } from 'lucide-react';
import { ElementRenderer } from './ElementRenderer';
import type { Message } from '../types';

interface ChatViewProps {
  messages: Message[];
  isLoading: boolean;
  onAction: (acao: string, userText?: string) => void;
  onSubmit: (text: string) => void;
}

// Atalhos de widgets disponíveis na barra de ações rápidas
const QUICK_WIDGETS = [
  {
    label: 'Criar um Quiz',
    colorClass: 'text-indigo-600 border-indigo-100 hover:bg-indigo-50',
    icon: <Sparkles size={12} className="mr-1" />,
    text: 'Quero testar meu conhecimento. Gere um Quiz rápido sobre este assunto.',
  },
  {
    label: '⏳ Linha do Tempo',
    colorClass: 'text-emerald-600 border-emerald-100 hover:bg-emerald-50',
    icon: null,
    text: 'Gere uma Linha do Tempo com os marcos mais importantes deste assunto.',
  },
  {
    label: '📊 Gráfico de Dados',
    colorClass: 'text-blue-600 border-blue-100 hover:bg-blue-50',
    icon: null,
    text: 'Busque estatísticas reais sobre este assunto e crie um GraficoBarras.',
  },
  {
    label: '💝 Analisar Meus Erros',
    colorClass: 'text-pink-600 border-pink-100 hover:bg-pink-50',
    icon: null,
    text: 'Simule o widget Feedback investigando meus possíveis erros de compreensão.',
  },
];

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  isLoading,
  onAction,
  onSubmit,
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Faz scroll automático para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    setInputValue('');
    onSubmit(text);
  };

  return (
    <>
      {/* Área de mensagens */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-gray-50/50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[90%] ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white p-4 rounded-3xl rounded-tr-sm shadow-sm'
                  : 'w-full'
              }`}
            >
              {msg.role === 'user' ? (
                // Mensagem do usuário: texto simples
                <p className="text-[15px]">
                  {(msg.content[0] as { conteudo: string }).conteudo}
                </p>
              ) : (
                // Mensagem da IA: renderiza os componentes SDUI
                <div className="bg-white p-5 rounded-3xl rounded-tl-sm shadow-sm border border-gray-100">
                  {msg.content.map((item, idx) => (
                    <ElementRenderer
                      key={idx}
                      item={item}
                      index={idx}
                      isLoading={isLoading}
                      onAction={onAction}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Indicador de loading enquanto aguarda a IA */}
        {isLoading && (
          <div className="flex items-start">
            <div className="bg-white p-4 rounded-3xl rounded-tl-sm shadow-sm border border-gray-100 flex items-center gap-3 text-gray-500">
              <Loader2 size={18} className="animate-spin text-indigo-600" />
              <span className="text-sm font-medium">
                Pesquisando na web e preparando o conteúdo...
              </span>
            </div>
          </div>
        )}

        {/* Âncora para o scroll automático */}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* Barra de input com atalhos de widgets */}
      <div className="bg-white border-t border-gray-100 flex flex-col rounded-b-[2rem] md:rounded-b-2xl overflow-hidden">

        {/* Botões de ação rápida (widgets) */}
        <div className="flex overflow-x-auto p-3 gap-2 border-b border-gray-50 flex-nowrap bg-gray-50/30">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center px-2 shrink-0 whitespace-nowrap">
            <Layers size={12} className="mr-1" />
            Widgets
          </span>
          {QUICK_WIDGETS.map((w, i) => (
            <button
              key={i}
              onClick={() => setInputValue(w.text)}
              className={`bg-white border ${w.colorClass} text-[11px] font-semibold py-1.5 px-3 rounded-full whitespace-nowrap transition-colors flex items-center shadow-sm shrink-0`}
            >
              {w.icon}
              {w.label}
            </button>
          ))}
        </div>

        {/* Campo de envio de mensagem */}
        <form onSubmit={handleSubmit} className="flex items-center gap-3 p-4 pb-6 md:pb-4">
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Faça perguntas ou peça um gráfico, quiz..."
            className="flex-1 bg-gray-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-full py-3.5 px-5 outline-none transition-all text-[15px]"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white p-3.5 rounded-full transition-colors shadow-sm"
            aria-label="Enviar mensagem"
          >
            <Send size={20} className="ml-0.5" />
          </button>
        </form>
      </div>
    </>
  );
};
