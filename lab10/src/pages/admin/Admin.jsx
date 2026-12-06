import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../hooks/useStore';
import { K, load, save } from '../../utils/storage';
import { STATUS } from '../customer/MyOrders';

function Admin() {
  const [tab, setTab] = useState('orders');
  const tabs = [['orders', 'Заказы'], ['services', 'Услуги'], ['users', 'Пользователи']];

  return (
    <main className="pc-page">
      <h1>Панель администратора</h1>
      <Stats key={tab} />
      <div className="tabs">
        {tabs.map(([key, title]) => (
          <button key={key} className={`pc-btn ${tab === key ? '' : 'light'}`} onClick={() => setTab(key)}>
            {title}
          </button>
        ))}
      </div>
      {tab === 'orders' && <OrdersAdmin />}
      {tab === 'services' && <ServicesAdmin />}
      {tab === 'users' && <UsersAdmin />}
    </main>
  );
}

// Статистика читается заново при каждом переключении вкладки
function Stats() {
  const { users } = useAuth();
  const services = load(K.services, []);
  const orders = load(K.orders, []);
  const revenue = orders.filter((o) => o.status === 'completed').reduce((sum, o) => sum + o.price, 0);
  const items = [
    ['Пользователей', users.length],
    ['Услуг', services.length],
    ['Заказов', orders.length],
    ['Ожидают', orders.filter((o) => o.status === 'pending').length],
    ['Выручка', revenue.toLocaleString('ru-RU') + ' ₽'],
  ];
  return (
    <div className="stats">
      {items.map(([label, value]) => (
        <div className="pc-card stat" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function OrdersAdmin() {
  const [orders, setOrders] = useStore(K.orders);
  const { users } = useAuth();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');

  const userName = (id) => users.find((u) => u.id === id)?.name || '—';
  const list = orders
    .filter((o) => status === 'all' || o.status === status)
    .filter((o) => (o.serviceTitle + ' ' + userName(o.userId) + ' ' + o.address).toLowerCase().includes(search.toLowerCase()));

  const changeStatus = (id, value) => setOrders(orders.map((o) => (o.id === id ? { ...o, status: value } : o)));

  return (
    <>
      <div className="toolbar">
        <input placeholder="Поиск по заказам..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Все статусы</option>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {list.length === 0 ? (
        <p className="pc-sub">Заказов не найдено</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Клиент</th><th>Услуга</th><th>Дата и время</th><th>Адрес</th><th>Цена</th><th>Статус</th></tr></thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.id}>
                  <td>{userName(o.userId)}</td>
                  <td>{o.serviceTitle}</td>
                  <td>{o.date} {o.time}</td>
                  <td>{o.address}{o.comment && <small>{o.comment}</small>}</td>
                  <td>{o.price} ₽</td>
                  <td>
                    <select value={o.status} onChange={(e) => changeStatus(o.id, e.target.value)}>
                      {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

const emptyService = { title: '', description: '', category: '', price: '', duration: '', image: '', popular: false, available: true };

function ServicesAdmin() {
  const [services, setServices] = useStore(K.services);
  const [form, setForm] = useState(emptyService);
  const [error, setError] = useState('');
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.category.trim() || !form.duration.trim()) {
      return setError('Заполните название, описание, категорию и длительность');
    }
    if (!(Number(form.price) > 0)) return setError('Цена должна быть больше 0');

    const item = { ...form, price: Number(form.price) };
    if (form.id) setServices(services.map((s) => (s.id === form.id ? item : s)));
    else setServices([...services, { ...item, id: String(Date.now()) }]);
    setForm(emptyService);
    setError('');
  };

  const remove = (s) => {
    if (window.confirm(`Удалить услугу «${s.title}»?`)) setServices(services.filter((x) => x.id !== s.id));
  };

  const toggle = (s) => setServices(services.map((x) => (x.id === s.id ? { ...x, available: !x.available } : x)));

  return (
    <>
      <form className="pc-card pc-form" onSubmit={handleSubmit}>
        <h3>{form.id ? 'Редактирование услуги' : 'Новая услуга'}</h3>
        <div className="form-row">
          <label>Название<input value={form.title} onChange={set('title')} /></label>
          <label>Категория<input value={form.category} onChange={set('category')} /></label>
        </div>
        <label>Описание<textarea rows="2" value={form.description} onChange={set('description')} /></label>
        <div className="form-row">
          <label>Цена, ₽<input type="number" value={form.price} onChange={set('price')} /></label>
          <label>Длительность<input value={form.duration} onChange={set('duration')} placeholder="60 минут" /></label>
        </div>
        <label>Ссылка на фото<input value={form.image} onChange={set('image')} placeholder="https://..." /></label>
        <label className="check"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Доступна для записи</label>
        <label className="check"><input type="checkbox" checked={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} /> Популярная (показывать на главной)</label>
        {error && <p className="pc-error">{error}</p>}
        <div className="form-actions">
          <button className="pc-btn">{form.id ? 'Сохранить' : 'Добавить услугу'}</button>
          {form.id && <button type="button" className="pc-btn light" onClick={() => setForm(emptyService)}>Отмена</button>}
        </div>
      </form>

      <div className="table-wrap">
        <table>
          <thead><tr><th>Услуга</th><th>Категория</th><th>Цена</th><th>Доступна</th><th></th></tr></thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td>{s.title}</td>
                <td>{s.category}</td>
                <td>{s.price} ₽</td>
                <td><button className="pc-btn small light" onClick={() => toggle(s)}>{s.available ? 'Да' : 'Нет'}</button></td>
                <td className="actions">
                  <button className="pc-btn small light" onClick={() => { setForm(s); window.scrollTo(0, 0); }}>Изменить</button>
                  <button className="pc-btn small danger" onClick={() => remove(s)}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function UsersAdmin() {
  const { users, saveUsers, user } = useAuth();
  const [edit, setEdit] = useState(null);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState({ text: '', error: false });
  const show = (text, error = false) => setMsg({ text, error });

  const list = users.filter((u) => (u.name + ' ' + u.email).toLowerCase().includes(search.toLowerCase()));

  const remove = (u) => {
    if (u.id === user.id) return show('Нельзя удалить самого себя', true);
    if (!window.confirm(`Удалить пользователя ${u.name}?`)) return;
    saveUsers(users.filter((x) => x.id !== u.id));
    save(K.orders, load(K.orders, []).filter((o) => o.userId !== u.id));
    show('Пользователь удалён');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!edit.name.trim() || !edit.email.trim()) return show('Заполните имя и email', true);
    if (users.some((u) => u.email === edit.email && u.id !== edit.id)) return show('Такой email уже занят', true);

    const old = users.find((u) => u.id === edit.id);
    const adminsCount = users.filter((u) => u.role === 'admin').length;
    if (old.role === 'admin' && edit.role !== 'admin' && adminsCount === 1) {
      return show('Нельзя понизить последнего администратора', true);
    }
    saveUsers(users.map((u) => (u.id === edit.id ? edit : u)));
    setEdit(null);
    show('Изменения сохранены');
  };

  return (
    <>
      {msg.text && <p className={msg.error ? 'pc-error' : 'pc-success'}>{msg.text}</p>}
      {edit && (
        <form className="pc-card pc-form" onSubmit={handleSubmit}>
          <h3>Редактирование пользователя</h3>
          <div className="form-row">
            <label>ФИО<input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></label>
            <label>Email<input value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value.toLowerCase() })} /></label>
          </div>
          <div className="form-row">
            <label>Телефон<input value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} /></label>
            <label>Роль
              <select value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value })}>
                <option value="user">Пользователь</option>
                <option value="admin">Администратор</option>
              </select>
            </label>
          </div>
          <div className="form-actions">
            <button className="pc-btn">Сохранить</button>
            <button type="button" className="pc-btn light" onClick={() => setEdit(null)}>Отмена</button>
          </div>
        </form>
      )}

      <div className="toolbar">
        <input placeholder="Поиск по имени или email..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ФИО</th><th>Email</th><th>Телефон</th><th>Роль</th><th></th></tr></thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td>
                <td>{u.role === 'admin' ? 'Администратор' : 'Пользователь'}</td>
                <td className="actions">
                  <button className="pc-btn small light" onClick={() => { setEdit(u); show(''); window.scrollTo(0, 0); }}>Изменить</button>
                  <button className="pc-btn small danger" onClick={() => remove(u)}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Admin;
