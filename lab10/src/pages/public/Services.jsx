import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { K } from '../../utils/storage';
import ServiceCard from '../../components/services/ServiceCard';
import '../../styles/services.css';

function Services() {
  const [services] = useStore(K.services);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все услуги');
  const [sort, setSort] = useState('default');

  const categories = [
    'Все услуги',
    ...new Set(services.map((service) => service.category)),
  ];

  const filteredServices = useMemo(() => {
    let result = services.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(search.toLowerCase()) ||
        service.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === 'Все услуги' || service.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === 'cheap') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === 'expensive') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sort === 'popular') {
      result = [...result].sort(
        (a, b) => Number(b.popular) - Number(a.popular)
      );
    }

    return result;
  }, [services, search, category, sort]);

  const resetFilters = () => {
    setSearch('');
    setCategory('Все услуги');
    setSort('default');
  };

  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero-content">
          <span className="services-eyebrow">
            ЗАБОТА О ВАШЕМ ПИТОМЦЕ
          </span>

          <h1>
            Всё для счастья
            <br />
            <span>вашего питомца.</span>
          </h1>

          <p>
            Выберите подходящую услугу, а мы позаботимся о том,
            чтобы ваш любимец получил внимание, заботу и комфорт.
          </p>
        </div>
      </section>

      <section className="services-catalog">
        <div className="services-heading">
          <div>
            <span className="services-section-label">PETCARE SERVICES</span>
            <h2>Наши услуги</h2>
            <p>Профессиональный уход с любовью к каждому питомцу.</p>
          </div>

          <span className="services-count">
            Найдено: {filteredServices.length}
          </span>
        </div>

        <div className="services-toolbar">
          <div className="services-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Найти услугу..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Очистить поиск"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <select
            className="services-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Сортировка услуг"
          >
            <option value="default">По умолчанию</option>
            <option value="popular">Сначала популярные</option>
            <option value="cheap">Сначала дешевле</option>
            <option value="expensive">Сначала дороже</option>
          </select>
        </div>

        <div className="services-filters">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`service-filter ${
                category === item ? 'active' : ''
              }`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredServices.length > 0 ? (
          <div className="services-grid">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="services-empty">
            <span>🐾</span>
            <h3>Услуги не найдены</h3>
            <p>
              Попробуйте изменить поисковый запрос или выбрать
              другую категорию.
            </p>
            <button type="button" onClick={resetFilters}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Services;