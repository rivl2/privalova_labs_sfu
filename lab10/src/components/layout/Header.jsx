import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PawPrint, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="header-logo" onClick={closeMenu}>
          <span className="logo-icon">
            <PawPrint size={25} />
          </span>
          <span>PetCare</span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`header-nav ${menuOpen ? 'active' : ''}`}>
          <Link to="/services" onClick={closeMenu}>Услуги</Link>
          <Link to="/#how-it-works" onClick={closeMenu}>Как это работает</Link>
          <Link to="/#about" onClick={closeMenu}>О нас</Link>
          <Link to="/#contacts" onClick={closeMenu}>Контакты</Link>
          {user?.role === 'user' && <Link to="/orders" onClick={closeMenu}>Мои заказы</Link>}
          {user?.role === 'admin' && <Link to="/admin" onClick={closeMenu}>Админ-панель</Link>}

          <div className="header-actions">
            {user ? (
              <>
                <Link to="/profile" className="header-login" onClick={closeMenu}>
                  {user.name.split(' ')[0]}
                </Link>
                <button className="header-register" onClick={handleLogout}>
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="header-login" onClick={closeMenu}>Войти</Link>
                <Link to="/register" className="header-register" onClick={closeMenu}>Регистрация</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
