import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import reactLogo from "../assets/react.svg";
import viteLogo from "/vite.svg";
import "./HomePage.css";

export default function HomePage() {
  const location = useLocation();
  const message = location.state?.message;
  const { logout, user } = useContext(AuthContext);

  return (
    <div className="home-page">
      <div className="home-wrapper">
        {message && <p className="home-message">{message}</p>}

        {/* Logos */}
        <div className="home-logos">
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>

        {/* Introdução */}
        <section className="home-intro">
          <h1>Front End Developer: React</h1>
          <p>
            Projeto de aprendizagem em React onde reúno várias funcionalidades
            desenvolvidas ao longo da formação.
          </p>
        </section>

        {/* Funcionalidades */}
        <section className="home-section">
          <h3>Funcionalidades</h3>
          <ul className="home-links">
            <li><Link to="/shoppingpage">Shopping</Link></li>
            <li><Link to="/giftlist">Prendas de Natal</Link></li>
            <li><Link to="/placesindex">Places</Link></li>
            <li><Link to="/starwarspeople">StarWars</Link></li>
          </ul>

          {user?.role === "student" && (
            <Link className="home-extra-link" to="/courses">
              Cursos do Cesae
            </Link>
          )}
        </section>

        {/* Autenticação */}
        <section className="home-section">
          {!user ? (
            <>
              <h4>Acesso</h4>
              <div className="home-auth">
                <Link to="/login">Login</Link>
                <Link to="/register">Registo</Link>
              </div>
            </>
          ) : (
            <button onClick={logout}>Logout</button>
          )}
        </section>


        <p className="home-note">
          Clica nos logótipos para saber mais sobre Vite e React.
        </p>
      </div>
    </div>
  );
}
