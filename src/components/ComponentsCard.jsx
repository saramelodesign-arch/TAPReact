// Importamos o logótipo do React a partir da pasta de assets
import reactLogo from '../assets/react.svg'

// Importamos o ficheiro de estilos CSS para este componente
import '../components/ComponentsCard.css'

// Definimos o componente funcional ComponentsCard
// Este componente recebe duas propriedades: title (título) e description (descrição)
export default function ComponentsCard({ title, description }) {
  return (
    // Criamos uma <div> com a classe "c-card" para aplicar estilos personalizados
    <div className="c-card">
      {/* Mostramos o título recebido como propriedade */}
      <h3>{title}</h3>

      {/* Mostramos a descrição recebida como propriedade */}
      <h6>{description}</h6>

      {/* Mostramos a imagem do logótipo do React */}
      <img src={reactLogo} alt="" />
    </div>
  )
}