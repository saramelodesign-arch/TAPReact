// Importa StrictMode — ferramenta do React que ajuda a detetar boas práticas e erros potenciais em modo de desenvolvimento
import { StrictMode } from 'react'

// Importa a função createRoot, usada para “ligar” o React à árvore DOM (a partir do React 18)
import { createRoot } from 'react-dom/client'

// Importa o ficheiro de estilos globais
import './index.css'

// Importa o componente principal da aplicação
import App from './App.jsx'

// Cria a ligação entre o React e o elemento HTML <div id="root"></div>
// e renderiza o componente <App /> dentro desse elemento
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
