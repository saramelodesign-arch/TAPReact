// importa o componente reutilizável Button
import Button from "./Button";

// define o componente funcional "CourseGoal"
// recebe as props title e description
function CourseGoal({ title, description }) {

  // função interna que mostra um alerta ao clicar no botão
  function alertHeySend() {
    alert('Documentos enviados!');
  }

  // JSX do componente
  return (
    <div>
      <h2>Title: {title}</h2>
      <p>Description: {description}</p>

      {/* botão que chama a função acima quando clicado */}
      <Button onClick={alertHeySend}>Enviar</Button>
    </div>
  );
}

// exporta o componente para poder ser usado noutros ficheiros
export default CourseGoal;
