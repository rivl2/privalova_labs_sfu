import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../hooks/useStore';
import { K } from '../../utils/storage';
import { fallbackImage } from '../../utils/images';

export const STATUS = {
  pending: 'Ожидает',
  confirmed: 'Подтверждён',
  completed: 'Выполнен',
  cancelled: 'Отменён',
};

function MyOrders() {
  const { user } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useStore(K.orders);
  const myOrders = orders.filter((o) => o.userId === user.id).reverse();

  const cancelOrder = (id) => {
    if (!window.confirm('Отменить заказ?')) return;
    setOrders(orders.map((o) => (o.id === id && o.userId === user.id ? { ...o, status: 'cancelled' } : o)));
  };

  return (
    <main className="pc-page">
      <h1>Мои заказы</h1>
      <p className="pc-sub">История ваших прогулок и ухода.</p>

      {location.state?.created && <p className="pc-success">Заказ успешно оформлен!</p>}

      {myOrders.length === 0 ? (
        <div className="pc-card pc-empty">
          <span>🐾</span>
          <h3>Заказов пока нет</h3>
          <Link to="/services" className="pc-btn">Выбрать услугу</Link>
        </div>
      ) : (
        <div className="orders-list">
          {myOrders.map((o) => (
            <article className="pc-card order-card" key={o.id}>
              <img src={o.image || fallbackImage} alt={o.serviceTitle} />
              <div className="order-info">
                <h3>{o.serviceTitle}</h3>
                <p><CalendarDays size={15} /> {o.date}, {o.time}</p>
                <p><MapPin size={15} /> {o.address}</p>
              </div>
              <div className="order-side">
                <b>{o.price.toLocaleString('ru-RU')} ₽</b>
                <span className={`badge ${o.status}`}>{STATUS[o.status]}</span>
                {o.status === 'pending' && (
                  <button className="pc-btn small light" onClick={() => cancelOrder(o.id)}>Отменить</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyOrders;
