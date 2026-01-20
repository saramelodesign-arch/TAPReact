// componente funcional simples
function MainGoal(props) {
  return (
    <div>
      {/* mostra o valor recebido através da prop 'objetivo' */}
      <p>{props.objetivo}</p>
    </div>
  );
}

// exporta o componente para poder ser usado noutros ficheiros
export default MainGoal;
