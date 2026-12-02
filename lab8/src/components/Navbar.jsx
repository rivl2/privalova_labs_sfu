
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">LAB 8</div>

      <div className="nav-links">
        <NavLink to="/calculator">
          Калькулятор
        </NavLink>

        <NavLink to="/posts">
          Публикации
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
