export interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
}

export interface ItemCarrinho extends Produto{
  quantidade: number;
}