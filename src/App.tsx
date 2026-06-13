// ============================================================
// COMPONENTE RAIZ: App
//
// Orquestra todo o fluxo da aplicação:
//   1. Tela inicial (TopicSelector) → aluno escolhe o tema
//   2. Chat (ChatView) → aluno interage com o tutor IA
//   3. Sidebar (HistorySidebar) → aluno acessa sessões antigas
//
// Os hooks useSessions e useChat encapsulam a lógica de negócio,
// mantendo este componente focado apenas na composição visual.
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, History } from 'lucide-react';
import { HistorySidebar } from './components/HistorySidebar';
import { TopicSelector } from './components/TopicSelector';
import { ChatView } from './components/ChatView';
import { useSessions } from './hooks/useSessions';
import { useChat } from './hooks/useChat';
import { parseRespostaIA } from './utils/parser';
import type { Message, StudySession } from './types';

// SAFELIST do TailwindCSS:
// Esta string garante que classes geradas dinamicamente pelo LLM
// sejam incluídas no CSS final (purge não as removeria sem isso).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _TAILWIND_SAFELIST =
  'bg-green-50 bg-green-100 bg-green-500 bg-green-600 hover:bg-green-700 text-green-800 border-green-500 ' +
  'bg-red-50 bg-red-100 bg-red-500 bg-red-600 hover:bg-red-700 text-red-800 border-red-500 ' +
  'bg-blue-50 bg-blue-100 bg-blue-500 bg-blue-600 hover:bg-blue-700 text-blue-800 border-blue-500 ' +
  'bg-indigo-50 bg-indigo-100 bg-indigo-500 bg-indigo-600 hover:bg-indigo-700 text-indigo-800 border-indigo-500 ' +
  'bg-yellow-50 text-yellow-800 border-yellow-500 ' +
  'bg-gray-50 bg-gray-100 bg-gray-200 bg-gray-500 bg-gray-600 bg-gray-700 hover:bg-gray-600 hover:bg-gray-700 ' +
  'text-gray-800 border-gray-500 text-white font-bold p-3 rounded-xl mt-2 mt-4 mt-6 w-full shadow-md shadow-sm text-center';

// Prompt de demonstração de todos os widgets disponíveis
const DEMO_PROMPT = `[AÇÃO DE SISTEMA]: Apresente um tutorial mostrando TODOS os widgets disponíveis. Use exatamente este formato:

[[Titulo | Bem-vindo à EduTutor AI! | text-2xl font-black text-indigo-700 mb-2 text-center | null]]
[[Texto | Esta aplicação usa Server-Driven UI: a IA gera a interface dinamicamente. Veja os widgets: | text-gray-600 mb-6 text-center leading-relaxed | null]]
[[Imagem | https://picsum.photos/seed/educacao/600/300 | w-full h-48 object-cover rounded-2xl shadow-md my-4 | null]]
[[SliderTempo | 1990: Invenção da Web, 2004: Web 2.0 e Redes Sociais, 2024: IA Generativa | w-full my-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm | null]]
[[GraficoBarras | Engajamento:98, Aulas Estáticas:30, Satisfação:85 | w-full my-4 bg-white pt-2 pb-6 pr-4 rounded-2xl border border-gray-100 shadow-sm | null]]
[[Quiz | O que significa SDUI?;;Server-Driven User Interface;;System-Driven User Intelligence;;Software Designed UI | w-full my-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm | null]]
[[Feedback | Ótimo progresso!;;Continue explorando os recursos do EduTutor AI. Qual widget você quer explorar mais?;;Quiz interativo;;Linha do Tempo;;Gráfico de dados | null | null]]`;

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const {
    sessions,
    activeSessionId,
    setActiveSessionId,
    createSession,
    updateSessionMessages,
  } = useSessions();

  const { initChat, sendMessage } = useChat();

  // Sincroniza as mensagens do chat com a sessão ativa no localStorage
  useEffect(() => {
    if (activeSessionId) {
      updateSessionMessages(activeSessionId, messages);
    }
  }, [messages, activeSessionId, updateSessionMessages]);

  /** Retorna para a tela inicial e limpa o estado atual */
  const resetToHome = () => {
    setIsStarted(false);
    setActiveSessionId(null);
    setMessages([]);
    setIsHistoryOpen(false);
  };

  /**
   * Envia uma mensagem/ação para o Gemini e processa a resposta.
   * @param acao - Nome da ação (usado como fallback se userText não for fornecido)
   * @param userText - Texto a ser exibido na bolha do usuário e enviado ao modelo
   * @param hideUserMessage - Se true, não exibe bolha do usuário (para mensagens de sistema)
   */
  const handleAction = useCallback(
    async (acao: string, userText?: string, hideUserMessage = false) => {
      const promptText = userText || `[O usuário escolheu a opção/ação]: ${acao}`;

      // Adiciona mensagem do usuário na tela (se não for mensagem de sistema)
      if (!hideUserMessage) {
        setMessages(prev => [
          ...prev,
          {
            role: 'user',
            content: [{ id: 0, tipo: 'texto' as const, conteudo: userText || acao }],
          },
        ]);
      }

      setIsLoading(true);

      try {
        const responseText = await sendMessage(promptText);
        const parsedContent = parseRespostaIA(responseText);
        setMessages(prev => [...prev, { role: 'ai', content: parsedContent }]);
      } catch (error) {
        console.error('Erro ao chamar o Gemini:', error);
        const errorMsg = `Ocorreu um erro ao contatar o tutor. [[Botao | Tentar Novamente | w-full bg-red-500 text-white p-3 rounded-lg mt-4 | ${acao}]]`;
        setMessages(prev => [
          ...prev,
          { role: 'ai', content: parseRespostaIA(errorMsg) },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [sendMessage]
  );

  /** Inicia uma nova sessão de estudo sobre o tópico escolhido */
  const startTopic = (topic: string) => {
    createSession(topic);
    setMessages([]);
    setIsStarted(true);
    initChat();

    handleAction(
      'start',
      `O aluno escolheu estudar o tópico: "${topic}". Por favor, faça uma pesquisa na web e apresente um "Mini Plano de Estudo" com botões para ele escolher por onde começar.`,
      true
    );
  };

  /** Inicia o tutorial de demonstração de todos os widgets */
  const startDemo = () => {
    createSession('Tour de Widgets (Demo)');
    setMessages([]);
    setIsStarted(true);
    initChat();
    handleAction('demo', DEMO_PROMPT, true);
  };

  /** Carrega uma sessão salva do histórico */
  const loadSession = (session: StudySession) => {
    setActiveSessionId(session.id);
    setMessages(session.messages || []);
    setIsStarted(true);
    setIsHistoryOpen(false);
    initChat(); // Re-inicializa o cliente LLM
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 md:p-6 font-sans relative">
      <div className="w-full max-w-3xl bg-white md:rounded-2xl shadow-2xl overflow-hidden flex flex-col h-screen md:h-[90vh] border-0 md:border border-gray-200 relative">

        {/* Drawer lateral de histórico */}
        <HistorySidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          onSelectSession={loadSession}
          onNewStudy={resetToHome}
        />

        {/* Header fixo */}
        <div className="bg-indigo-600 pt-6 pb-4 px-6 text-white flex items-center justify-between shadow-md z-10">
          <div className="flex items-center gap-4">
            <div
              className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-sm cursor-pointer hover:bg-white/30 transition-colors"
              onClick={resetToHome}
              role="button"
              aria-label="Voltar à tela inicial"
            >
              <BookOpen size={24} className="text-white" />
            </div>
            <div>
              <h1
                className="font-bold text-xl tracking-tight cursor-pointer"
                onClick={resetToHome}
              >
                EduTutor AI
              </h1>
              <p className="text-indigo-200 text-xs font-medium tracking-wide uppercase mt-0.5">
                ODS 4 — Educação de Qualidade
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            aria-label="Ver histórico de estudos"
          >
            <History size={24} className="text-white" />
          </button>
        </div>

        {/* Conteúdo principal: seletor de tópico ou chat */}
        {!isStarted ? (
          <TopicSelector onSelectTopic={startTopic} onStartDemo={startDemo} />
        ) : (
          <ChatView
            messages={messages}
            isLoading={isLoading}
            onAction={handleAction}
            onSubmit={text => handleAction(text, text)}
          />
        )}
      </div>
    </div>
  );
}
