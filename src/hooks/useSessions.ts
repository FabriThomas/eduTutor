// ============================================================
// HOOK: useSessions
//
// Gerencia o histórico de sessões de estudo do usuário.
// Os dados são persistidos no localStorage do navegador,
// permitindo que o aluno retome estudos anteriores.
//
// Responsabilidades:
//   - Criar novas sessões
//   - Carregar sessões existentes
//   - Sincronizar mensagens com a sessão ativa
//   - Persistir tudo no localStorage automaticamente
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import type { StudySession, Message } from '../types';

const STORAGE_KEY = 'edututor_sessions';

export function useSessions() {
  // Carrega sessões salvas do localStorage ao inicializar
  const [sessions, setSessions] = useState<StudySession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as StudySession[]) : [];
    } catch {
      return [];
    }
  });

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  // Sempre que a lista de sessões mudar, persiste no localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  /**
   * Cria uma nova sessão de estudo e a define como ativa.
   * @returns A nova sessão criada
   */
  function createSession(topic: string): StudySession {
    const newSession: StudySession = {
      id: Date.now().toString(),
      topic,
      date: Date.now(),
      messages: [],
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    return newSession;
  }

  /**
   * Atualiza as mensagens de uma sessão específica.
   * Chamado sempre que uma nova mensagem é adicionada ao chat.
   * useCallback garante referência estável para uso em dependency arrays.
   */
  const updateSessionMessages = useCallback((sessionId: string, messages: Message[]) => {
    setSessions(prev =>
      prev.map(s => (s.id === sessionId ? { ...s, messages } : s))
    );
  }, []);

  return {
    sessions,
    activeSessionId,
    setActiveSessionId,
    createSession,
    updateSessionMessages,
  };
}
