# EduTutor AI 🎓

Tutor educacional inteligente baseado em **Server-Driven UI (SDUI)** e **Google Gemini AI**, desenvolvido como trabalho acadêmico voltado ao **ODS 4 — Educação de Qualidade**.

---

## 📖 Sobre o Projeto

O EduTutor AI é um MVP que elimina telas e componentes estáticos: toda a interface é **gerada dinamicamente pela inteligência artificial**. O modelo Gemini retorna respostas que misturam texto livre com "tags mágicas" — e o frontend as converte em widgets React interativos em tempo real.

### Como Funciona (SDUI)

```
Aluno digita → Gemini responde com tags → Parser (Regex) → Widgets React renderizados
```

**Exemplo de resposta do LLM:**
```
Vamos aprender sobre a Revolução Industrial!

[[Titulo | Revolução Industrial | text-2xl font-bold text-gray-800 | null]]
[[Quiz | Quando começou a Rev. Industrial?;;1760;;1850;;1900 | null | null]]
[[SliderTempo | 1760:Início na Inglaterra, 1800:Expansão Europa, 1850:Era do Vapor | null | null]]
```

---

## 🚀 Como Rodar Localmente

**Pré-requisitos:** Node.js 18+

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/edututor-ai.git
cd edututor-ai

# 2. Instale as dependências
npm install

# 3. Configure a chave da API
cp .env.example .env.local
# Edite .env.local e insira sua GEMINI_API_KEY
# Obtenha em: https://aistudio.google.com/app/apikey

# 4. Rode o servidor de desenvolvimento
npm run dev
```

Acesse: `http://localhost:3000`

---

## 🧩 Widgets Disponíveis

| Widget | Descrição | Formato dos Dados |
|--------|-----------|-------------------|
| `Titulo` | Cabeçalho estilizado | String simples |
| `Texto` | Parágrafo explicativo | String simples |
| `Botao` | Botão de ação/navegação | String simples + ação |
| `Imagem` | Imagem com URL | URL string |
| `Quiz` | Múltipla escolha interativa | `Pergunta;;Certa;;Errada1;;Errada2` |
| `Feedback` | Mensagem motivacional/corretiva | `Titulo;;Mensagem;;Opcao1;;Opcao2` |
| `SliderTempo` | Linha do tempo navegável | `Ano:Desc, Ano:Desc` |
| `GraficoBarras` | Gráfico de barras dinâmico | `Label:Valor, Label:Valor` |

---

## 🗂️ Estrutura do Projeto

```
src/
├── types/
│   └── index.ts              # Todos os tipos TypeScript
├── utils/
│   └── parser.ts             # Parser Regex de tags SDUI
├── hooks/
│   ├── useChat.ts            # Comunicação com o Gemini
│   └── useSessions.ts        # Gerenciamento de sessões (localStorage)
├── components/
│   ├── widgets/
│   │   ├── QuizWidget.tsx
│   │   ├── SliderTempoWidget.tsx
│   │   ├── GraficoBarrasWidget.tsx
│   │   └── FeedbackWidget.tsx
│   ├── ElementRenderer.tsx   # Motor de renderização SDUI
│   ├── HistorySidebar.tsx    # Drawer de histórico de sessões
│   ├── TopicSelector.tsx     # Tela inicial de seleção de tópico
│   └── ChatView.tsx          # Interface do chat
├── App.tsx                   # Componente raiz
├── main.tsx                  # Entry point
└── index.css                 # Tailwind CSS
```

---

## 🛠️ Stack Tecnológica

| Tecnologia | Versão | Uso |
|-----------|--------|-----|
| React | 19 | UI |
| TypeScript | 5.8 | Tipagem estática |
| Vite | 6 | Build tool |
| Tailwind CSS | 4 | Estilização |
| `@google/genai` | 1.29 | SDK do Gemini |
| `lucide-react` | 0.546 | Ícones |

---

## 👥 Equipe

| Integrante |
| [Augusto Palma Guglielmi] |
| [Fabricio Notoya Thomas] |
| [Thiago Lopes Martins] | 
---

## 📄 Licença

Projeto acadêmico. Todos os direitos reservados.
