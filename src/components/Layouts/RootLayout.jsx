import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import reactLogo from "../../assets/react.svg";
import viteLogo from "/vite.svg";
import "./RootLayout.css";
import Login from "../Login";
import Button from "../Button";

export default function RootLayout() {
  // Controla se o login está visível
  const [showLogin, setShowLogin] = useState(false);

  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo-area">
          <img src={viteLogo} alt="Vite logo" className="nav-logo vite" />
          <img src={reactLogo} alt="React logo" className="nav-logo react" />
          <h1 className="site-title">React & Vite Lab</h1>
        </div>

        {/* Links principais */}
        <nav>
          <ul className="nav-links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">Sobre</NavLink></li>
            <li><NavLink to="/subjects">Matérias</NavLink></li>
            <li><NavLink to="/contacts">Contactos</NavLink></li>
            <li><NavLink to="/courses">Cursos</NavLink></li>
          </ul>
        </nav>
      </header>

      {/* CONTEÚDO DAS PÁGINAS */}
      <main>
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="footer-content">
          <p>🚀 Projeto feito com <span className="react">React</span> + <span className="vite">Vite</span></p>
          <h3>Sara Melo</h3>
          <p className="small">© {new Date().getFullYear()} — Front-End Playground</p>
        </div>
      </footer>

      {/* MODAL DE LOGIN */}
      {showLogin && (
        <div className="modal-overlay" onClick={closeLogin}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeLogin}>×</button>
            <Login />
          </div>
        </div>
      )}
    </>
  );
}
