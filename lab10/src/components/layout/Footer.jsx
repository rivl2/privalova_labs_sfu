import { Link } from 'react-router-dom';
import { PawPrint, Heart, ArrowUpRight } from 'lucide-react';
import '../../styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <PawPrint size={25} />
              <span>PetCare</span>
            </Link>

            <p>
              Забота о питомцах каждый день.
              Помогаем вам находить надёжный уход
              и больше времени проводить вместе.
            </p>
          </div>

          <div className="footer-column">
            <h3>Навигация</h3>
            <Link to="/">Главная</Link>
            <Link to="/services">Услуги</Link>
            <Link to="/#about">О нас</Link>
            <Link to="/#how-it-works">Как это работает</Link>
          </div>

          <div className="footer-column">
            <h3>Личный кабинет</h3>
            <Link to="/login">Войти</Link>
            <Link to="/register">Регистрация</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PetCare. Учебный проект.</span>
          <span className="footer-made">
            Создано с <Heart size={14} /> для питомцев
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;