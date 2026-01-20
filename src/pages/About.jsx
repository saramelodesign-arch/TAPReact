import reactLogo from '../assets/react.svg';
import viteLogo from '/vite.svg';
import '../App.css';
import MainGoal from '../components/MainGoal';
import CourseGoal from '../components/CourseGoal';
import courseInfo from '../data/courseInfo';

export default function About() {
  const goals = [
    'Aprender React e construir aplicações incríveis!',
    'Criar interfaces simples e intuitivas.',
    'Ter o meu código limpo e rápido.',
  ];

  return (

    <section className="about-page">

      <div className="home-logos">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Sobre o Projeto</h1>
      <p>
        Esta aplicação foi desenvolvida como projeto de aprendizagem para praticar
        <strong> React </strong> e <strong>Vite</strong>.
      </p>

      <p>
        O foco principal foi compreender os fundamentos do desenvolvimento front-end,
        criando componentes reutilizáveis, rotas e estados simples.
      </p>

      <h2>Objetivos do Projeto</h2>
      <ul>
        <li>Aprender a estrutura base de uma aplicação React</li>
        <li>Trabalhar com componentes, props e estado</li>
        <li>Criar interfaces simples e funcionais</li>
        <li>Consolidar boas práticas de organização de código</li>
      </ul>

      <h2>Curso</h2>
      <p><strong>Tema:</strong> React</p>
      <p>
        <strong>Descrição:</strong> Introdução e prática dos conceitos fundamentais
        de Front-End com React.
      </p>

      <p className="hint">
        Clica nos logótipos para saber mais sobre Vite e React.
      </p>
    </section>



  );
}
