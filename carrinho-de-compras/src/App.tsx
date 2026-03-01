import type { Produto, ItemCarrinho} from './types/types'
import { useState } from 'react'
function App() {
  const produtosDaLoja: Produto[] = [
    {id: 1, nome: "Teclado", preco: 300, descricao: 'Teclado com switch mecanico'}
  ]
  

  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([])

  return(
    
  )
}

export default App
