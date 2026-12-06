import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = login(email, password);
    if (err) setError(err);
    else navigate(location.state?.from || '/');
  };

  return (
    <main className="auth-page">
      <div className="auth-photo">
        <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1000" alt="Две счастливые собаки" />
        <p>Your pet.<br />Our care.</p>
      </div>

      <form className="auth-form pc-form" onSubmit={handleSubmit}>
        <h1>С возвращением</h1>
        <p className="pc-sub">Войдите, чтобы заказывать прогулки для питомца.</p>
        <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@petcare.com" /></label>
        <label>Пароль<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="pc-error">{error}</p>}
        <button className="pc-btn">Войти</button>
        <p className="pc-sub">Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
      </form>
    </main>
  );
}

export default Login;
