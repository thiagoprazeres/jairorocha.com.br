import type { Imovel } from '../interfaces/imovel.interface';

export function normalizarCodigo(codigo: string): string {
  return codigo.trim().toUpperCase();
}

export function catalogoComCodigos(rows: readonly Imovel[]): Imovel[] {
  const contagem = new Map<string, number>();
  for (const imovel of rows) {
    const codigo = normalizarCodigo(imovel.codigoReferenciaImovel);
    contagem.set(codigo, (contagem.get(codigo) ?? 0) + 1);
  }
  return rows.map(imovel => {
    const codigo = normalizarCodigo(imovel.codigoReferenciaImovel);
    // Referências numéricas e alfanuméricas são válidas. Textos livres usam o ID.
    const valido = /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(codigo) && /[0-9]/.test(codigo);
    return { ...imovel, codigoUrl: valido && contagem.get(codigo) === 1 ? codigo : undefined };
  });
}

export function urlImovel(imovel: Imovel): string {
  const partes = [imovel.tipoImovel.categoriaImovel.slug, imovel.tipoImovel.slug];
  if (imovel.codigoUrl) partes.push(imovel.codigoUrl);
  else partes.push(imovel.urlCustom, String(imovel.id));
  return '/imoveis/' + partes.map(encodeURIComponent).join('/');
}
