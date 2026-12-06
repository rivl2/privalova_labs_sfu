
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Heart,
  Star,
  CheckCircle2,
} from 'lucide-react';

import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import ServiceCard from '../../components/services/ServiceCard';
import { useStore } from '../../hooks/useStore';
import { K } from '../../utils/storage';
import { Link } from 'react-router-dom';
import '../../styles/home.css';

function Home() {
  const [services] = useStore(K.services);
  const popularServices = services.filter((service) => service.popular);

  return (
    <>

      <main>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container hero-grid">

            <div className="hero-content">
              <div className="hero-label">
                <span className="hero-label-dot"></span>
                ЗАБОТА, КОТОРАЯ ИДЁТ ОТ СЕРДЦА
              </div>

              <h1>
                Счастливые питомцы.
                <br />
                <span>Счастливые хозяева.</span>
              </h1>

              <p className="hero-description">
                Профессиональная забота о питомцах стала проще.
                Выбирайте надёжных специалистов, которые
                относятся к вашим любимцам как к своим.
              </p>

              <div className="hero-buttons">
                <a href="#services" className="primary-button">
                  Наши услуги <ArrowUpRight size={19} />
                </a>

                <a href="#how-it-works" className="secondary-button">
                  Как это работает <ArrowRight size={17} />
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-avatars">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                    alt="Владелица питомца"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                    alt="Владелец питомца"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100"
                    alt="Владелица питомца"
                  />
                </div>

                <div>
                  <div className="trust-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        fill="currentColor"
                      />
                    ))}
                  </div>
                  <span>Нам доверяют владельцы питомцев</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=1200"
                alt="Счастливый золотистый ретривер на прогулке"
              />

              <div className="hero-floating-card">
                <div className="floating-icon">
                  <Heart size={20} fill="currentColor" />
                </div>

                <div>
                  <strong>С любовью к каждому</strong>
                  <span>Забота о каждом питомце</span>
                </div>
              </div>

             
            </div>

          </div>

          
        </section>

        {/* SERVICES */}
        <section className="section services-section" id="services">
          <div className="container">

            <div className="section-heading">
              <div>
                <span className="eyebrow">НАШИ УСЛУГИ</span>

                <h2>
                  Забота о каждом
                  <span> пушистом друге.</span>
                </h2>

                <p>
                  От ежедневных прогулок до домашнего ухода —
                  выбирайте то, что лучше всего подходит вашему любимцу.
                </p>
              </div>

              <a href="#contacts" className="text-link">
                Помочь с выбором? <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="services-grid">
              {popularServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                />
              ))}
            </div>

            <div className="services-bottom">
              <span>
                Внимательная забота. Счастливые хвостики. Каждый день.
              </span>

              <Link to="/services" className="button-primary">
                Узнать больше <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          className="section how-section"
          id="how-it-works"
        >
          <div className="container">

            <div className="center-heading">
              <span className="eyebrow">ВСЁ ПРОСТО</span>

              <h2>
                Больше радости.
                <br />
                <span>Меньше забот.</span>
              </h2>

              <p>
                Забронировать заботу для своего питомца
                ещё никогда не было так просто.
              </p>
            </div>

            <div className="steps-grid">

              <div className="step-card">
                <span className="step-number">01</span>

                <div className="step-icon">
                  <span>⌕</span>
                </div>

                <h3>Выберите услугу</h3>

                <p>
                  Изучите наши услуги и найдите
                  подходящий вариант для своего питомца.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">02</span>

                <div className="step-icon">
                  <Clock size={30} />
                </div>

                <h3>Оформите заказ</h3>

                <p>
                  Выберите удобную дату и время
                  для следующей прогулки или ухода.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">03</span>

                <div className="step-icon">
                  <Heart size={30} />
                </div>

                <h3>Наслаждайтесь спокойствием</h3>

                <p>
                  Отдыхайте, зная, что ваш любимец
                  получает внимание и заботу.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT / BENEFITS */}
        <section className="section about-section" id="about">
          <div className="container about-grid">

            <div className="about-visual">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1000"
                alt="Две счастливые собаки вместе"
              />

              <div className="about-photo-caption">
                <span>МЫ РАДЫ КАЖДОМУ ПИТОМЦУ</span>
                <strong>Важен каждый любимец.</strong>
              </div>
            </div>

            <div className="about-content">
              <span className="eyebrow">ПОЧЕМУ PETCARE</span>

              <h2>
                Ваш питомец заслуживает
                <span> самого лучшего.</span>
              </h2>

              <p className="about-description">
                Мы верим, что хорошая забота строится на доверии,
                доброте и внимании к каждой мелочи.
                Счастье вашего питомца — наш главный приоритет.
              </p>

              <div className="benefit-item">
                <div className="benefit-icon">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <h3>Нам можно доверять</h3>
                  <p>
                    Внимательное отношение и забота о каждом питомце.
                  </p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon">
                  <Heart size={23} />
                </div>

                <div>
                  <h3>Индивидуальный подход</h3>
                  <p>
                    Услуги с учётом характера и потребностей вашего любимца.
                  </p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon">
                  <CheckCircle2 size={23} />
                </div>

                <div>
                  <h3>Удобное бронирование</h3>
                  <p>
                    Управляйте услугами и заказами в одном месте.
                  </p>
                </div>
              </div>

              <a
                href="#services"
                className="primary-button about-button"
              >
                Выбрать услугу <ArrowUpRight size={18} />
              </a>
            </div>

          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section testimonials-section">
          <div className="container">

            <div className="center-heading">
              <span className="eyebrow">ВАШИ ОТЗЫВЫ</span>

              <h2>
                Счастливые питомцы,
                <span> счастливые истории.</span>
              </h2>

              <p>
                Немного любви и благодарности от нашего сообщества.
              </p>
            </div>

            <div className="testimonials-grid">

              <article className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>

                <p>
                  «Наконец-то сервис, который понимает,
                  как много для меня значит моя собака.
                  Заказывать услуги очень просто!»
                </p>

                <div className="testimonial-author">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100"
                    alt="Сара"
                  />

                  <div>
                    <strong>Сара М.</strong>
                    <span>Владелица собаки</span>
                  </div>
                </div>
              </article>

              <article className="testimonial-card featured-testimonial">
                <div className="testimonial-stars">★★★★★</div>

                <p>
                  «Теперь я могу спокойно заниматься работой,
                  зная, что мой любимец в надёжных руках.
                  Мне очень нравится этот сервис!»
                </p>

                <div className="testimonial-author">
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100"
                    alt="Даниэль"
                  />

                  <div>
                    <strong>Даниэль Р.</strong>
                    <span>Владелец питомца</span>
                  </div>
                </div>
              </article>

              <article className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>

                <p>
                  «Прекрасный опыт! Всё просто, удобно
                  и именно то, что нужно занятым
                  владельцам домашних животных».
                </p>

                <div className="testimonial-author">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                    alt="Эмили"
                  />

                  <div>
                    <strong>Эмили К.</strong>
                    <span>Владелица собаки</span>
                  </div>
                </div>
              </article>

            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta-section">
          <div className="container">

            <div className="final-cta">
              <div>
                <span className="eyebrow">
                  СЛЕДУЮЩЕЕ ПРИКЛЮЧЕНИЕ ВАШЕГО ПИТОМЦА
                </span>

                <h2>
                  Готовы к новым
                  <br />
                  счастливым моментам?
                </h2>

                <p>
                  Подарите своему любимцу заботу,
                  которой он заслуживает.
                </p>

                <a href="#services" className="cta-light-button">
                  Посмотреть услуги <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="cta-decoration">
                <img
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800"
                  alt="Милая счастливая собака"
                />

                <span>
                  Создано с любовью
                  <br />
                  к питомцам ♡
                </span>
              </div>
            </div>

          </div>
        </section>

      </main>


    </>
  );
}

export default Home;
