
import { Link } from 'react-router-dom';
import ComponentsCard from '../components/ComponentsCard';
import { CORE_CONCEPTS } from '../data/coreConcepts';
import '../App.css';

export default function Courses() {
  return (
    <section className="courses-page">
      <h1>Cursos no CESAE Digital</h1>
      <p className="courses-intro">
        Explora alguns dos principais cursos de desenvolvimento disponíveis, 
        com foco em tecnologias modernas e práticas do mercado.
      </p>

      {/* Secção de navegação rápida */}
      <div className="courses-links">
        <Link to="/course/react" className="course-link">Curso React</Link>
        <Link to="/course/laravel" className="course-link">Curso Laravel</Link>
        <Link to="/course/js" className="course-link">Curso JavaScript</Link>
      </div>

      {/* Secção de cards com os conceitos principais */}
      <div className="courses-grid">
        {CORE_CONCEPTS.map((item) => (
          <ComponentsCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
