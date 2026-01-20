import { Link, useParams } from 'react-router-dom';

export default function Course(){
    //vai à base de dados, tabela de cursos, 
    // e traz todos os cursos inscrits na base de dados numa forma de array: cursos = []

    let {course_name} = useParams();
    alert(`O curso é ` + course_name);

    return(
        <div>
        <h6>Aqui está a info de um curso</h6>

        {/* //ciclo for que itera o array de sursos
        //  e para cada um mostra nome do curso, duração, 
        // regime e link para abrir uma nova página com toda a info do curso */}

<Link>Curso</Link>
</div>
    )
}