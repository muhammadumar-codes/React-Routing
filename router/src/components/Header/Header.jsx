import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header-container">
      <div id="header-logo">React Router Dom</div>
      <nav className="nav-container">
        <ul className="header-menu">
          <NavLink to="/">
            <li>Home</li>
          </NavLink>
          <NavLink to="/about">
            <li>About</li>
          </NavLink>
          <NavLink to="/contact">
            <li>Contact</li>
          </NavLink>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
