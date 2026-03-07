import React from 'react'
import type { ItemCarrinho } from '../types/types'
type CarrinhoProps = {
  itens: ItemCarrinho[]
}

const Carrinho = ({ itens } : CarrinhoProps) => {
  const total = itens.reduce((acc, item) => {
    return acc + item.preco * item.quantidade
  }, 0)
  return (
    <div>
      <h2>Carrinho</h2>
        {itens.map((item) => (
          <div key={item.id}>
        ))}
    </div>
  )
}

export default Carrinho