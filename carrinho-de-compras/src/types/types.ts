export interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
}

//Item carrinho vai herdar tudo que Produto tem + a propriedade quantidade
export interface ItemCarrinho extends Produto{
  quantidade: number;
}