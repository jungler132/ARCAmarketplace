import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { createStore } from "../api";
import { useAuth } from "../auth";
import "./Account.css";

export function Account() {
  const { user, token, loading, refresh } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (loading) {
    return (
      <div className="page account container">
        <p>Загрузка…</p>
      </div>
    );
  }

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  const store = user.stores?.[0];

  async function onCreateStore(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await createStore({ name, description }, token!);
      await refresh();
      setName("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page account">
      <div className="container account__inner">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="account__eyebrow">Кабинет</p>
          <h1>{user.name}</h1>
          <p className="account__email">{user.email}</p>
        </motion.header>

        {store ? (
          <section className="account__card">
            <p className="account__label">Твой магазин</p>
            <h2>{store.name}</h2>
            <p className="account__slug">/{store.slug}</p>
            <div className="account__actions">
              <Link to={`/store/${store.slug}`} className="btn btn--solid">
                Открыть витрину
              </Link>
              <Link to="/create" className="btn btn--outline">
                Добавить товар
              </Link>
            </div>
          </section>
        ) : (
          <section className="account__card">
            <p className="account__label">Магазин ещё не создан</p>
            <h2>Открой свой магазин</h2>
            <p className="account__text">
              После создания сможешь добавлять товары — они появятся на твоей
              витрине и в общем каталоге.
            </p>
            <form className="account__form" onSubmit={onCreateStore}>
              <label>
                Название
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="My Velvet Shop"
                />
              </label>
              <label>
                Описание
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Женские мини и вечерние образы"
                />
              </label>
              {error && <p className="account__error">{error}</p>}
              <button type="submit" className="btn btn--solid" disabled={saving}>
                {saving ? "Создаём…" : "Создать магазин"}
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
