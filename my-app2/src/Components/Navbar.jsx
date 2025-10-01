import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <nav className="navbar-container">
        <div className="logo-container">
          <img 
            src="https://github.com/HaroldCusis/logoCuy/blob/main/logo.png?raw=true" 
            alt="Logo" 
            className="logo" 
          />
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">
              Inicio
            </Link>
          </li>
        </ul>
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/contactos" className="nav-link">Contactos</Link>
          </li>
          <li>
            <Link to="/testimonios" className="nav-link">Testimonios</Link>          
          </li>
        </ul>
      </nav>
    </nav>
  );
}

export default Navbar;
