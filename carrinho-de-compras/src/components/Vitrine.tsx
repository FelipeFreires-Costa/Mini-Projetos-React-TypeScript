import React from 'react'

import type { Produto } from '../types/types'

type Props = {
  produto: Produto

  //recebe produto como paremetro
  //e nao retorna nada
  aoAdicionar: (produto : Produto) => void
}

const Vitrine = ({ produto, aoAdicionar } : props) => {
  return (
    <div style={{border: "1px solid gray", padding: 10, margin: 10}}>
      <h3>{produto.nome}</h3>
      <p>{produto.descricao}</p>
      <p>{produto.preco}</p>
      <button onClick={() => aoAdicionar(produto)}>Adicionar carrinho</button>
    </div>
  )
}

export default Vitrine