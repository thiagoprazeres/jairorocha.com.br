import type { Imovel } from '../../../interfaces/imovel.interface';

export function normalizar(texto: string): string {
  return texto.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function sugestoesDeBusca(imoveis: readonly Imovel[]): string[] {
  const sugestoes = new Map<string, { texto: string; prioridade: number }>();

  function adicionar(valor: string, prioridade: number): void {
    const texto = valor?.trim();
    if (!texto) return;
    const chave = normalizar(texto);
    const existente = sugestoes.get(chave);
    if (!existente || prioridade < existente.prioridade) {
      sugestoes.set(chave, { texto, prioridade });
    }
  }

  for (const imovel of imoveis) {
    const prioridade = imovel.destaquebanner === '1' ? 0 : imovel.destaque === '1' ? 1 : 2;
    adicionar(imovel.nomeImovel, prioridade);
    adicionar(imovel.nomeBairro, 2);
    adicionar(imovel.nomeCidade, 2);
    adicionar(imovel.codigoReferenciaImovel, 2);
  }

  return [...sugestoes.values()]
    .sort((a, b) => a.prioridade - b.prioridade || a.texto.localeCompare(b.texto, 'pt-BR', { numeric: true }))
    .map(({ texto }) => texto);
}
