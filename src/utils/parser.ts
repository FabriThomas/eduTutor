// ============================================================
// PARSER DE TAGS SDUI (Server-Driven UI)
//
// Conceito de Teoria da Computação aplicado:
// Usamos uma Expressão Regular para separar o texto livre
// das "tags mágicas" que o LLM insere na resposta.
//
// Formato esperado:
//   [[ TipoDoComponente | ConteudoOuDados | ClassesTailwind | AcaoInterna ]]
//
// Exemplo:
//   [[Quiz | Qual o maior planeta?;;Júpiter;;Marte;;Terra | null | null]]
// ============================================================

import type { ParsedItem, ChartBarData, TimelineData } from '../types';

/**
 * Recebe o texto bruto retornado pelo LLM e devolve um array
 * de itens ParsedItem (texto ou componente) prontos para renderização.
 */
export function parseRespostaIA(texto: string): ParsedItem[] {
  // O regex [\s\S] captura qualquer caractere, incluindo quebras de linha,
  // caso o LLM formate a tag em múltiplas linhas.
  const partes = texto.split(/(\[\[[\s\S]*?\]\])/g);

  return partes
    .filter(p => p !== '')
    .map((parte, index) => {
      // Se a parte é uma tag [[...]], processamos como componente
      if (parte.startsWith('[[') && parte.endsWith(']]')) {
        const conteudoTag = parte.slice(2, -2);
        const params = conteudoTag.split('|').map(p => p.trim());

        // Normaliza o nome do componente removendo acentos usando \u notation
        // (ex: "Título" -> "Titulo") para evitar falhas de matching
        let componente = params[0] || '';
        componente = componente
          .normalize('NFD')
          .replace(/[̀-ͯ]/g, '')
          .trim();

        const dados = params[1] || '';
        const estilos = params[2] || '';
        const acao = params[3] === 'null' || !params[3] ? null : params[3];

        // Faz o parsing especializado por tipo de componente
        let dadosProcessados: string | ChartBarData[] | TimelineData[] | string[] = dados;

        if (componente === 'GraficoBarras') {
          // Formato: "Label1:Valor1, Label2:Valor2"
          dadosProcessados = dados.split(',').map(item => {
            const [label, value] = item.split(':').map(s => s.trim());
            const numericValue = Number(value);
            return { label, value: isNaN(numericValue) ? 0 : numericValue } as ChartBarData;
          });
        } else if (componente === 'SliderTempo') {
          // Formato: "Ano1:Descricao1, Ano2:Descricao2"
          dadosProcessados = dados.split(',').map(item => {
            const [year, desc] = item.split(':').map(s => s.trim());
            return { year, desc } as TimelineData;
          });
        } else if (componente === 'Quiz' || componente === 'Feedback') {
          // Formato: "Item1;;Item2;;Item3"
          dadosProcessados = dados.split(';;').map(s => s.trim());
        }

        return {
          id: index,
          tipo: 'componente' as const,
          componente,
          dados: dadosProcessados,
          estilos,
          acao,
        };
      }

      // Caso contrário, é texto puro
      return {
        id: index,
        tipo: 'texto' as const,
        conteudo: parte,
      };
    });
}
