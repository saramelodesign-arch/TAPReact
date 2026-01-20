import { useState } from "react"
// Importa o hook useState do React — permite criar e atualizar valores dinâmicos dentro de componentes funcionais.

import Button from "./Button"
// Importa o componente Button personalizado — serve para renderizar os botões de escolha de tema.

import { EXAMPLES } from "../data/coreConcepts"
// Importa um objeto com dados (provavelmente algo como EXAMPLES.jsx, EXAMPLES.props, etc.)
// Cada tema contém título e descrição que serão mostrados dinamicamente.

// Declara o componente principal
export default function ReactSubject() {
  // Estado "description" começa sem valor definido (undefined)
  // Vai guardar o tema selecionado ('jsx', 'props' ou 'state')
  const [description, setDescription] = useState();

  // Função chamada quando o utilizador escolhe um tema
  function changeSubject(subject) {
    // Atualiza o estado com o valor recebido (nome do tema)
    setDescription(subject);
  }

  // JSX que o componente vai renderizar
  return (
    <div className="subjects-card center">

      {/* título da secção */}
      <h3>Matéria de React</h3>

      {/* lista de botões para escolher o tema */}

      {/* cada botão chama changeSubject() com um tema diferente */}
      <div className="button-group">
        <Button onClick={() => changeSubject('jsx')}>JSX</Button>
        <Button onClick={() => changeSubject('props')}>Props</Button>
        <Button onClick={() => changeSubject('state')}>State</Button>
      </div>


      {/* renderização condicional:
            se nenhum tema foi escolhido, mostra mensagem de instrução.
            caso contrário, mostra os dados do tema selecionado. */}
      {!description ? (
        'Por favor escolha um tema:'
      ) : (
        <div>
          {/* proteção com operador condicional:
                se o título existir, mostra-o;
                caso contrário, mostra mensagem alternativa */}
          <h4>
            {EXAMPLES[description].title
              ? EXAMPLES[description].title
              : 'Título não carregado'}
          </h4>

          {/* mostra a descrição correspondente */}
          <p>{EXAMPLES[description].description}</p>
        </div>
      )}
    </div>
  );
}
