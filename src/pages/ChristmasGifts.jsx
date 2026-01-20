import { useState } from 'react'
import GiftList from '../data/GiftList'
import Button from '../components/Button'
import './ChristmasGifts.css'

export default function ChristmasGifts() {
  const [activeFamiliar, setActiveFamiliar] = useState(null)

  function renderGifts() {
    if (!activeFamiliar) {
      return <p>Escolhe alguém para ver as prendas</p>
    }

    const gifts = GiftList[activeFamiliar]

    if (!gifts) {
      return <p>Ups! Não foi possível carregar a lista de {activeFamiliar}.</p>
    }

    if (gifts.length === 0) {
      return <p>{activeFamiliar} ainda não tem prendas atribuídas.</p>
    }

    return (
      <ul className="gift-list">
        {gifts.map((gift) => (
          <li key={gift.id}>
            <strong>{gift.familiar}:</strong> {gift.item} — {gift.preco}€
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="shopping-page">
      <div className="shopping-wrapper">
        <h2>Prendas de Natal</h2>
        <p>Seleciona quem vai tratar das compras:</p>

        <div className="gift-tabs">
          <Button onClick={() => setActiveFamiliar('Sara')} className={activeFamiliar === 'Sara' ? 'active' : ''}>
            Sara
          </Button>

          <Button onClick={() => setActiveFamiliar('Valeria')} className={activeFamiliar === 'Valeria' ? 'active' : ''}>
            Valéria
          </Button>

          <Button onClick={() => setActiveFamiliar('Jorge')} className={activeFamiliar === 'Jorge' ? 'active' : ''}>
            Jorge
          </Button>
        </div>

        <div className="gift-content">
          {renderGifts()}
        </div>
      </div>
    </div>
  )
}
