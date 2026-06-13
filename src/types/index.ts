// ============================================================
// TIPOS CENTRALIZADOS DO EDUTUTOR AI
// Todos os tipos TypeScript do projeto ficam aqui,
// facilitando manutenção e evitando duplicação de código.
// ============================================================

/** Papel do autor de uma mensagem no chat */
export type MessageRole = 'user' | 'ai';

/** Dado de uma barra no gráfico de barras */
export type ChartBarData = {
  label: string;
  value: number;
};

/** Dado de um evento na linha do tempo */
export type TimelineData = {
  year: string;
  desc: string;
};

/** Item de texto puro (gerado pelo LLM fora das tags [[...]]) */
export type ParsedTextItem = {
  id: number;
  tipo: 'texto';
  conteudo: string;
};

/** Item de componente SDUI (extraído das tags [[TipoDoComponente | ...]]) */
export type ParsedComponentItem = {
  id: number;
  tipo: 'componente';
  componente: string;
  dados: string | ChartBarData[] | TimelineData[] | string[];
  estilos: string;
  acao: string | null;
};

/** União dos dois tipos de item que podem existir no conteúdo de uma mensagem */
export type ParsedItem = ParsedTextItem | ParsedComponentItem;

/** Mensagem do chat (enviada pelo usuário ou gerada pela IA) */
export type Message = {
  role: MessageRole;
  content: ParsedItem[];
};

/** Sessão de estudo salva no localStorage */
export type StudySession = {
  id: string;
  topic: string;
  date: number;
  messages: Message[];
};
