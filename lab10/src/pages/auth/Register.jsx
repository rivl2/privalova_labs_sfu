import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = register(form);
    if (err) setError(err);
    else navigate('/services');
  };

  return (
    <main className="auth-page">
      <div className="auth-photo">
        <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1000" alt="Счастливая собака" />
        <p>Счастливые питомцы.<br />Счастливые хозяева.</p>
      </div>

      <form className="auth-form pc-form" onSubmit={handleSubmit}>
        <h1>Создать аккаунт</h1>
        <p className="pc-sub">Это займёт меньше минуты.</p>
        <label>ФИО<input value={form.name} onChange={set('name')} /></label>
        <label>Email<input value={form.email} onChange={set('email')} /></label>
        <label>Телефон<input value={form.phone} onChange={set('phone')} /></label>
        <label>Пароль<input type="password" value={form.password} onChange={set('password')} /></label>
        <label>Повторите пароль<input type="password" value={form.confirm} onChange={set('confirm')} /></label>
        {error && <p className="pc-error">{error}</p>}
        <button className="pc-btn">Зарегистрироваться</button>
        <p className="pc-sub">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      </form>
    </main>
  );
}

export default Register;
