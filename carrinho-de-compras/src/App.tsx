import Carrinho from './components/Carrinho'
import Vitrine from './components/Vitrine'
import type { Produto, ItemCarrinho } from './types/types'
import { useState } from 'react'
function App() {
  const produtosDaLoja: Produto[] = [
    {id: 1, nome: "Teclado", preco: 300, descricao: 'Teclado com switch mecanico'},
    {id: 2, nome: "Monitor", preco: 700, descricao: 'Monitor IPS 144hz'},
    {id: 3, nome: "Mouse", preco: 100, descricao: 'Mouse 16000DPI'},
  ]
  

  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([])

  function adicionarAoCarrinho(produtoClicado: Produto){
    //verificar se o intem clicado existe dentro do carrinho
    const itemExistente = carrinho.find((item) => item.id === produtoClicado.id)

    if(itemExistente){

      //o produto ja esta no carrinho, entao apenas adiciona mais um
      const novaLista = carrinho.map((item) => {
        if(item.id === produtoClicado.id){
          return { ...item, quantidade: item.quantidade + 1 }
        }
        return item
      })
      //coloca no carrinho
      setCarrinho(novaLista)
    //se nao existe, adiciona um novo item com a quantidade 1
    }else{
    const novoItem = {
      ...produtoClicado,
      quantidade: 1
    }
    setCarrinho([...carrinho, novoItem])
  }

    
  }
  return(
    <div>
    {
      produtosDaLoja.map((produto) => (
        <Vitrine
          key={produto.id}
          produto={produto}
          aoAdicionar={adicionarAoCarrinho}
        />
      ))
    }
    <Carrinho itens={carrinho}/>

    </div>

  )
}

export default App
