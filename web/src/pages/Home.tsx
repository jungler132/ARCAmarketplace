import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getProducts, getStores, type Product, type Store } from "../api";
import { ProductGrid } from "../components/ProductGrid";
import { Footer } from "../components/Footer";
import "./Home.css";

const COLLAGE = [
  {
    src: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=90",
    alt: "Чёрное мини-платье",
    className: "hero-collage__item hero-collage__item--a",
  },
  {
    src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=90",
    alt: "Шёлковый слип",
    className: "hero-collage__item hero-collage__item--b",
  },
  {
    src: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=90",
    alt: "Красное коктейльное",
    className: "hero-collage__item hero-collage__item--c",
  },
  {
    src: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=1000&q=90",
    alt: "Бандажное мини",
    className: "hero-collage__item hero-collage__item--d",
  },
  {
    src: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=90",
    alt: "Каблуки",
    className: "hero-collage__item hero-collage__item--e",
  },
];

const MARQUEE = [
  "Мини",
  "Атлас",
  "Вечер",
  "Кружево",
  "Каблуки",
  "Бельё",
  "Клуб",
  "Шёлк",
];

export function Home() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [stores, setStores] = useState<Store[]>([]);

  useEffect(() => {
    getProducts({ inStock: true })
      .then((items) => setFeatured(items.slice(0, 8)))
      .catch(console.error);
    getStores()
      .then((items) => setStores(items.slice(0, 3)))
      .catch(console.error);
  }, []);

  return (
    <div className="page home">
      <section className="hero hero--collage">
        <div className="hero-collage" aria-hidden="true">
          {COLLAGE.map((item, i) => (
            <motion.div
              key={item.src}
              className={item.className}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.08 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img src={item.src} alt={item.alt} />
            </motion.div>
          ))}
        </div>

        <div className="hero__veil hero__veil--soft" />

        <div className="hero__content hero__content--collage">
          <motion.p
            className="hero__brand"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            ARCA
          </motion.p>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32 }}
          >
            Маркетплейс женской одежды
          </motion.h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
          >
            Мини, вечерние образы и бельё — от разных магазинов на одной
            витрине.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52 }}
          >
            <Link to="/shop" className="btn btn--light">
              Смотреть каталог
            </Link>
            <Link to="/register" className="btn btn--ghost">
              Открыть магазин
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee__track">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={`${word}-${i}`}>{word}</span>
          ))}
        </div>
      </div>

      <section className="home-section container">
        <div className="home-section__head">
          <h2>Магазины</h2>
          <Link to="/stores">Все магазины →</Link>
        </div>
        <div className="home-stores">
          {stores.map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
            >
              <Link to={`/store/${store.slug}`} className="home-store">
                <span className="home-store__index">0{i + 1}</span>
                <span>{store.name}</span>
                <small>{store.productsCount ?? 0} вещей</small>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="home-section container">
        <div className="home-section__head">
          <h2>Сейчас в наличии</h2>
          <Link to="/shop">Весь каталог →</Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="home-cta">
        <div className="container home-cta__inner">
          <p className="home-cta__eyebrow">Для продавцов</p>
          <h2>Свой магазин за минуту</h2>
          <p>
            Зарегистрируйся, создай витрину и выложи первую вещь — она сразу
            появится в общем каталоге.
          </p>
          <div className="home-cta__actions">
            <Link to="/register" className="btn btn--solid">
              Создать аккаунт
            </Link>
            <Link to="/stores" className="btn btn--outline">
              Смотреть магазины
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
