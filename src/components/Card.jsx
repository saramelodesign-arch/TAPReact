import './ComponentsCard.css';

export default function Card({ firstName, lastName = 'Silva', title }) {
  return (
    <div className="c-card">
      <h3>{firstName} {lastName}</h3>
      <p>{title}</p>
    </div>
  );
}
