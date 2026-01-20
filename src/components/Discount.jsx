// importa o hook useState do React
import { useState } from "react";

// componente funcional "Discount"
export default function Discount() {

  // cria uma variável de estado "price" e uma função para a atualizar
  // valor inicial: '100' (string)
  const [price, setPrice] = useState('100');

  // função que altera o preço para o valor recebido
  function applyDiscount(valueDiscount) {
    setPrice(valueDiscount);
  }

  // JSX renderizado
  return (
    <div>
      {/* mostra o valor atual do preço */}
      <p data-testid="price">{price}€</p>

      {/* botão que chama applyDiscount com valor '75' */}
      <button onClick={() => applyDiscount('75')}>Apply Discount</button>
    </div>
  );
}
