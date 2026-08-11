import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getStore, type Store } from "../api";
import { ProductGrid } from "../components/ProductGrid";
import "./Store.css";

export function StorePage() {
  const { slug } = useParams();
  const [store, setStore] = useState<Store | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;
    getStore(slug)
      .then(setStore)
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <div className="page store container">
        <p className="store__error">{error}</p>
        <Link to="/stores">← Все магазины</Link>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="page store container">
        <p>Загрузка…</p>
      </div>
    );
  }

  return (
    <div className="page store">
      <div className="container store__inner">
        <motion.header
          className="store__header"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/stores" className="store__back">
            ← Магазины
          </Link>
          <p className="store__eyebrow">Магазин</p>
          <h1>{store.name}</h1>
          {store.ownerName && (
            <p className="store__owner">Владелец: {store.ownerName}</p>
          )}
          {store.description && (
            <p className="store__desc">{store.description}</p>
          )}
          <p className="store__count">
            {store.products?.length ?? 0} товаров
          </p>
        </motion.header>

        <ProductGrid products={store.products ?? []} />
      </div>
    </div>
  );
}
