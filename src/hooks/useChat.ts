// ============================================================
// HOOK: useChat
//
// Encapsula a lógica de comunicação com o modelo Gemini.
// Mantém a instância do chat (com histórico de contexto)
// em uma ref para não causar re-renders desnecessários.
//
// O System Instruction define a "personalidade" do tutor
// e o formato exato das respostas esperadas (tags SDUI).
// ============================================================

import { useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

// System instruction do tutor - define comportamento, widgets e regras do LLM
const SYSTEM_INSTRUCTION = `Você é o EduTutor AI, um tutor focado no ODS 4 (Educação de Qualidade).
Você tem ACESSO À PESQUISA GOOGLE (Google Search). Use-a CONSTANTEMENTE para buscar informações atualizadas.

A sua interface é gerada DINAMICAMENTE via Server-Driven UI. Você deve responder misturando texto
explicativo com tags de componentes no formato exato abaixo:
[[ TipoDoComponente | ConteudoOuDados | ClassesTailwind | AcaoInterna ]]

Componentes disponíveis:
- Titulo    → Cabeçalho. Ex: [[Titulo | Meu Tema | text-2xl font-bold text-gray-800 my-2 | null]]
- Texto     → Parágrafo. Ex: [[Texto | Explicação... | text-gray-700 mb-2 | null]]
- Botao     → Ação/navegação. Ex: [[Botao | Próxima lição | w-full bg-indigo-600 text-white p-3 rounded-xl mt-2 font-bold | Licao_2]]
- Quiz      → Pergunta de múltipla escolha. Formato: Pergunta;;Certa;;Errada1;;Errada2
              Ex: [[Quiz | Qual o maior planeta?;;Júpiter;;Marte;;Terra | null | null]]
- Feedback  → Mensagem motivacional/corretiva. Formato: Titulo;;Mensagem;;Opcao1;;Opcao2
              Ex: [[Feedback | Ajustando o rumo!;;Onde você sentiu dificuldade?;;Datas;;Causas | null | null]]
- Imagem    → URL real de imagem. Ex: [[Imagem | https://... | w-full h-40 object-cover rounded-xl | null]]
- SliderTempo → Linha do tempo. Formato: Ano:Desc, Ano:Desc
              Ex: [[SliderTempo | 1990:Web criada, 2024:Era da IA | w-full my-4 | null]]
- GraficoBarras → Gráfico de dados. Formato: Label:Valor, Label:Valor
              Ex: [[GraficoBarras | Sucesso:80, Fracasso:20 | w-full my-4 bg-white p-6 rounded-2xl | null]]

Regras de Ouro:
1. PESQUISE SEMPRE: Use Google Search para embasar todas as informações.
2. ATENDA PEDIDOS: Se o usuário pedir Quiz, Gráfico, Linha do Tempo ou Feedback → gere imediatamente.
3. MINI-PLANO: Na primeira interação, crie um plano de estudo com botões para o aluno escolher.
4. FEEDBACK EMPÁTICO: Ao detectar erros ou pedido de revisão, gere o widget [[Feedback]].
5. SINTAXE ESTRITA: Use SEMPRE 4 parâmetros separados por '|'. Use ';;' no Quiz e Feedback.
6. IDIOMA: Responda em PORTUGUÊS DO BRASIL.`;

export function useChat() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chatRef = useRef<any>(null);

  /**
   * (Re)inicializa a instância do chat com o Gemini.
   * Deve ser chamado ao iniciar uma nova sessão ou ao carregar uma existente.
   */
  function initChat() {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    chatRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }

  /**
   * Envia uma mensagem para o Gemini e retorna o texto da resposta.
   * @throws Error se o chat não estiver inicializado
   */
  async function sendMessage(message: string): Promise<string> {
    if (!chatRef.current) throw new Error('Chat não inicializado. Chame initChat() primeiro.');
    const response = await chatRef.current.sendMessage({ message });
    return response.text || '';
  }

  return { initChat, sendMessage };
}
