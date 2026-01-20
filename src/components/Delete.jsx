// importa o hook useState do React
import { useState } from "react";

// importa o botão reutilizável criado anteriormente
import Button from "./Button";

// componente funcional "Delete"
export default function Delete() {

  // cria um estado booleano (verdadeiro/falso)
  // por defeito: false (nenhum alerta visível)
  const [deleteClicked, setDeleteClicked] = useState(false);


  return (
    <div>
      {/* renderização condicional:
          só mostra o <div id="alert"> se deleteClicked === true */}
      {deleteClicked &&

        <div data-testid="alert" id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>

          {/* botão interno para fechar o alerta
              altera o estado de novo para false */}
          <button onClick={() => setDeleteClicked(false)}>Proceed</button>
        </div>
      }

      {/* botão principal para “abrir” o alerta */}
      <Button onClick={() => setDeleteClicked(true)}>Delete</Button>
    </div>
  );
}
