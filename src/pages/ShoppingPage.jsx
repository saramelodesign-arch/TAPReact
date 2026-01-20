import shoppingList from '../data/shoppingList'
import './ShoppingPage.css'

export default function ShoppingPage() {
  return (
    <div className="shopping-page">
      <div className="shopping-wrapper">
        <h2>A minha Lista de Compras</h2>

        <ul className="shopping-list">
          {shoppingList.map((item) => (
            <li key={item.item}>
              <span className="item-name">{item.item}</span>
              <span className="item-qt">{item.qt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
