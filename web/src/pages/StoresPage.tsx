import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getStores, type Store } from "../api";
import "./Store.css";

export function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getStores()
      .then(setStores)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="page store">
      <div className="container store__inner">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="store__eyebrow">Витрины</p>
          <h1>Магазины</h1>
          <p className="store__desc">
            Каждый продавец — своя витрина. Зайди внутрь и смотри только их
            коллекцию.
          </p>
        </motion.header>

        {error && <p className="store__error">{error}</p>}

        <div className="stores-grid">
          {stores.map((store, index) => (
            <motion.article
              key={store.id}
              className="store-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.05, 0.3) }}
            >
              <Link to={`/store/${store.slug}`}>
                <p className="store-card__owner">{store.ownerName}</p>
                <h2>{store.name}</h2>
                <p className="store-card__desc">
                  {store.description || "Без описания"}
                </p>
                <p className="store-card__count">
                  {store.productsCount ?? 0} товаров →
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
