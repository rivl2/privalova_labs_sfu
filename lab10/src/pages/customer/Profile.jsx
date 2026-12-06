import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

function Profile() {
  const { user, users, saveUsers } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone, password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess('');
    if (!form.name.trim() || !form.phone.trim()) return setError('Имя и телефон обязательны');
    if (form.password && form.password.length < 6) return setError('Пароль должен быть не короче 6 символов');

    saveUsers(
      users.map((u) =>
        u.id === user.id
          ? { ...u, name: form.name.trim(), phone: form.phone.trim(), password: form.password || u.password }
          : u
      )
    );
    setError('');
    setForm({ ...form, password: '' });
    setSuccess('Данные сохранены');
  };

  return (
    <main className="pc-page narrow-page">
      <h1>Мой профиль</h1>
      <p className="pc-sub">Здесь можно изменить свои данные.</p>

      <form className="pc-card pc-form" onSubmit={handleSubmit}>
        <label>Email<input value={user.email} disabled /></label>
        <label>ФИО<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Телефон<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        <label>Новый пароль (необязательно)<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        {error && <p className="pc-error">{error}</p>}
        {success && <p className="pc-success">{success}</p>}
        <button className="pc-btn">Сохранить</button>
      </form>
    </main>
  );
}

export default Profile;
