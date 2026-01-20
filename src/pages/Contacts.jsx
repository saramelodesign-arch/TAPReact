import Card from "../components/Card";
import userData from "../data/userData";
import { Link } from "react-router-dom";
import './Contacts.css';


export default function Contacts() {
  return (
    <section className="contacts-page">
      <h3>Estes são os meus contactos</h3>

      <div className="contacts-grid">
        <Card {...userData} />
        <Card firstName="António" title="Gestor" />
        <Card firstName="Cristina" title="Gestora Pedagógica" />
      </div>

      <Link to="/">Home</Link>
    </section>
  );
}
