import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../hooks/useStore';
import { K } from '../../utils/storage';
import { fallbackImage } from '../../utils/images';

function Booking() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [services] = useStore(K.services);
  const [orders, setOrders] = useStore(K.orders);

  const available = services.filter((s) => s.available);
  const [serviceId, setServiceId] = useState(params.get('serviceId') || '');
  const [form, setForm] = useState({ date: '', time: '', address: '', comment: '' });
  const [error, setError] = useState('');

  const service = available.find((s) => s.id === serviceId);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);

    if (!service) return setError('Выберите доступную услугу');
    if (!form.date || !form.time || !form.address.trim()) return setError('Заполните дату, время и адрес');
    if (form.date < today) return setError('Нельзя выбрать прошедшую дату');

    setOrders([
      ...orders,
      {
        id: Date.now(),
        userId: user.id,
        serviceId: service.id,
        serviceTitle: service.title,
        image: service.image,
        price: service.price,
        ...form,
        status: 'pending',
      },
    ]);
    navigate('/orders', { state: { created: true } });
  };

  return (
    <main className="pc-page narrow-page">
      <h1>Оформление заказа</h1>
      <p className="pc-sub">Выберите время, а мы позаботимся о прогулке.</p>

      <form className="pc-card pc-form" onSubmit={handleSubmit}>
        <label>
          Услуга
          <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
            <option value="">— выберите услугу —</option>
            {available.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </label>

        {service && (
          <div className="booking-summary">
            <img src={service.image || fallbackImage} alt={service.title} />
            <div>
              <strong>{service.title}</strong>
              <span>{service.duration}</span>
              <b>{service.price.toLocaleString('ru-RU')} ₽</b>
            </div>
          </div>
        )}

        <div className="form-row">
          <label>Дата<input type="date" value={form.date} onChange={set('date')} /></label>
          <label>Время<input type="time" value={form.time} onChange={set('time')} /></label>
        </div>
        <label>Адрес<input value={form.address} onChange={set('address')} placeholder="Город, улица, дом" /></label>
        <label>Комментарий<textarea rows="3" value={form.comment} onChange={set('comment')} /></label>

        {error && <p className="pc-error">{error}</p>}
        <div className="form-actions">
          <button className="pc-btn">Заказать{service ? ` · ${service.price.toLocaleString('ru-RU')} ₽` : ''}</button>
          <Link to="/services" className="pc-btn light">Отмена</Link>
        </div>
      </form>
    </main>
  );
}

export default Booking;
