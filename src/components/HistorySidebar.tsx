// ============================================================
// COMPONENTE: HistorySidebar
//
// Drawer lateral que exibe o histórico de sessões de estudo.
// Ao clicar em uma sessão, o usuário pode retomá-la do ponto
// onde parou, pois as mensagens ficam salvas no localStorage.
// ============================================================

import React from 'react';
import { X, Clock, Plus } from 'lucide-react';
import type { StudySession } from '../types';

interface HistorySidebarProps {
  sessions: StudySession[];
  activeSessionId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectSession: (session: StudySession) => void;
  onNewStudy: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  sessions,
  activeSessionId,
  isOpen,
  onClose,
  onSelectSession,
  onNewStudy,
}) => {
  // Não renderiza nada se o drawer estiver fechado
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex">
      {/* Overlay escurecido (clique para fechar) */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />

      {/* Painel lateral */}
      <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Clock size={20} className="text-indigo-600" />
            Histórico de Estudos
          </h2>
          <button
            onClick={onClose}
            className="p-2 bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-full transition-colors"
            aria-label="Fechar histórico"
          >
            <X size={16} />
          </button>
        </div>

        {/* Lista de sessões */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {sessions.length === 0 ? (
            <p className="text-sm text-gray-500 text-center mt-8">
              Nenhum tópico estudado ainda.
              <br />
              Comece uma nova sessão!
            </p>
          ) : (
            sessions.map(sess => (
              <button
                key={sess.id}
                onClick={() => onSelectSession(sess)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  sess.id === activeSessionId
                    ? 'bg-indigo-50 border-indigo-200 shadow-sm'
                    : 'bg-white border-gray-100 hover:border-indigo-300 hover:bg-gray-50'
                }`}
              >
                <h3 className="font-semibold text-gray-800 line-clamp-1">{sess.topic}</h3>
                <p className="text-xs text-gray-400 mt-1.5">
                  {new Date(sess.date).toLocaleDateString('pt-BR')}{' '}
                  às {new Date(sess.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Botão de nova sessão */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <button
            onClick={onNewStudy}
            className="w-full bg-white border border-gray-200 text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 font-bold py-3 px-4 rounded-xl transition-colors flex justify-center items-center gap-2 shadow-sm"
          >
            <Plus size={18} />
            Novo Estudo
          </button>
        </div>
      </div>
    </div>
  );
};
