import { Link, useParams } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import { K } from '../../utils/storage';
import { fallbackImage } from '../../utils/images';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Heart,
  ShieldCheck,
  CalendarDays,
} from 'lucide-react';

import '../../styles/service-details.css';

function ServiceDetails() {
  const { id } = useParams();
  const [services] = useStore(K.services);

  // Находим услугу по ID из URL
  const service = services.find((item) => item.id === id);

  // Если услуга не найдена
  if (!service) {
    return (
      <main className="container section service-not-found">
        <h1>Услуга не найдена</h1>
        <p>Возможно, услуга была удалена или ссылка неверна.</p>
        <Link to="/services" className="service-back-link">
          <ArrowLeft size={18} />
          Вернуться к услугам
        </Link>
      </main>
    );
  }

  return (
    <main className="service-details-page">
      <div className="container">

        {/* Навигация */}
        <Link to="/services" className="service-back-link">
          <ArrowLeft size={18} />
          Все услуги
        </Link>

        {/* Основной блок */}
        <section className="service-details">

          {/* Фотография */}
          <div className="service-details-image">
            <img
              src={service.image || fallbackImage}
              alt={service.title}
            />

            {service.popular && (
              <span className="service-popular-label">
                Популярная услуга
              </span>
            )}
          </div>

          {/* Информация */}
          <div className="service-details-content">

            <span className="service-category">
              {service.category}
            </span>

            <h1>{service.title}</h1>

            <p className="service-full-description">
              {service.description}
            </p>

            {/* Цена и продолжительность */}
            <div className="service-info-grid">

              <div className="service-info-card">
                <span>Стоимость</span>
                <strong>{service.price.toLocaleString('ru-RU')} ₽</strong>
              </div>

              <div className="service-info-card">
                <span>Продолжительность</span>
                <strong>
                  <Clock size={18} />
                  {service.duration}
                </strong>
              </div>

            </div>

            {/* Доступность */}
            <div className={`service-availability ${service.available ? 'is-available' : 'is-unavailable'}`}>
              {service.available ? (
                <>
                  <CheckCircle2 size={19} />
                  Услуга доступна для записи
                </>
              ) : (
                <>
                  <Heart size={19} />
                  Временно недоступна
                </>
              )}
            </div>

            {/* Кнопка записи */}
            {service.available ? (
              <Link
                to={`/booking?serviceId=${service.id}`}
                className="service-book-button"
              >
                <CalendarDays size={19} />
                Записаться на услугу
                <ArrowRight size={19} />
              </Link>
            ) : (
              <button
                className="service-book-button disabled"
                disabled
              >
                Запись временно недоступна
              </button>
            )}

            <p className="service-book-note">
              <ShieldCheck size={17} />
              Забота о вашем питомце — наш главный приоритет.
            </p>

          </div>
        </section>

        {/* Дополнительная информация */}
        <section className="service-benefits">
          <h2>Почему выбирают PetCare?</h2>

          <div className="service-benefits-grid">

            <div className="service-benefit">
              <Heart size={25} />
              <h3>Индивидуальный подход</h3>
              <p>
                Учитываем особенности и потребности каждого питомца.
              </p>
            </div>

            <div className="service-benefit">
              <ShieldCheck size={25} />
              <h3>Надёжная забота</h3>
              <p>
                Ответственно относимся к безопасности животных.
              </p>
            </div>

            <div className="service-benefit">
              <Clock size={25} />
              <h3>Удобное время</h3>
              <p>
                Выбирайте подходящую дату и время для услуги.
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}

export default ServiceDetails;