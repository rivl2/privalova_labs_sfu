import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { fallbackImage } from '../../utils/images';

function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      className="service-card-link"
      aria-label={`Подробнее об услуге: ${service.title}`}
    >
      <article className="service-card">
        <div className="service-image-wrap">
          <img
            src={service.image || fallbackImage}
            alt={service.title}
            className="service-image"
          />

          <span className="service-category">
            {service.category}
          </span>

          {!service.available && (
            <span className="service-unavailable">Недоступна</span>
          )}

          <span className="service-arrow">
            <ArrowUpRight size={20} />
          </span>
        </div>

        <div className="service-info">
          <div className="service-title-row">
            <h3>{service.title}</h3>

            <span className="service-price">
              {service.price.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <p>{service.description}</p>

          <div className="service-duration">
            <Clock size={15} />
            <span>{service.duration}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default ServiceCard;