import { useState } from 'react';
import Button from '../components/Button';
import ReactSubject from '../components/ReactSubject';
import Delete from '../components/Delete';
import Discount from '../components/Discount';
import CourseGoal from '../components/CourseGoal';
import courseInfo from '../data/courseInfo';

import reactLogo from "../assets/react.svg";
import viteLogo from "/vite.svg";

import './Subjects.css';

export default function Subjects() {
  const [chosenSubject, setChosenSubject] = useState('Nenhuma matéria selecionada');

  function getSubject(subject) {
    setChosenSubject(`Matéria escolhida: ${subject}`);
  }

  return (
    <section className="subjects-page">
      
      {/* Logos */}
      <div className="subjects-logos">
        <img src={viteLogo} className="logo" alt="Vite logo" />
        <img src={reactLogo} className="logo react" alt="React logo" />
      </div>

      <h1>Matérias e Funcionalidades</h1>

      <div className="subjects-wrapper">

        {/* React */}
        <div className="subjects-card">
          <ReactSubject />
        </div>

        {/* Eventos */}
        <div className="subjects-card">
          <h3>Eventos Dinâmicos</h3>

          <div className="button-group">
            <Button onClick={() => getSubject('JS')}>Matéria JS</Button>
            <Button onClick={() => getSubject('React')}>Matéria React</Button>
            <Button onClick={() => getSubject('SQL')}>Matéria SQL</Button>
          </div>

          <p className="subject-result">{chosenSubject}</p>
        </div>

        {/* Delete */}
        <div className="subjects-card center">
          <Delete />
        </div>

        {/* Discount */}
        <div className="subjects-card center">
          <Discount />
        </div>

        {/* Course */}
        <div className="subjects-card center">
          <CourseGoal {...courseInfo} />
        </div>

      </div>
    </section>
  );
}

