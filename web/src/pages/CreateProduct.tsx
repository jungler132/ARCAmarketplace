import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { createProduct } from "../api";
import { useAuth } from "../auth";
import "./CreateProduct.css";

import { CATEGORY_OPTIONS } from "../labels";

const empty = {
  name: "",
  brand: "",
  category: "платье",
  size: "M",
  color: "",
  price: "",
  description: "",
  material: "",
  tags: "",
  imageUrl: "",
  inStock: true,
};

export function CreateProduct() {
  const navigate = useNavigate();
  const { user, token, loading } = useAuth();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof typeof empty>(key: K, value: (typeof empty)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  if (loading) {
    return (
      <div className="page create container">
        <p>Загрузка…</p>
      </div>
    );
  }

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  const store = user.stores?.[0];
  if (!store) {
    return (
      <div className="page create">
        <div className="container create__inner">
          <div className="create__intro">
            <p className="create__eyebrow">Studio</p>
            <h1>Сначала магазин</h1>
            <p>
              Чтобы добавлять товары, создай свой магазин в кабинете.
            </p>
            <Link to="/account" className="btn btn--solid" style={{ marginTop: "1.25rem" }}>
              В кабинет
            </Link>
          </div>
        </div>
      </div>
    );
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const product = await createProduct(
        {
          name: form.name.trim(),
          brand: form.brand.trim(),
          category: form.category,
          size: form.size.trim(),
          color: form.color.trim(),
          price: Number(form.price),
          description: form.description.trim() || undefined,
          material: form.material.trim() || undefined,
          tags: form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          imageUrl: form.imageUrl.trim() || undefined,
          inStock: form.inStock,
        },
        token!,
      );
      navigate(`/product/${product.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка сохранения");
      setSaving(false);
    }
  }

  return (
    <div className="page create">
      <div className="container create__inner">
        <motion.div
          className="create__intro"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="create__eyebrow">Studio</p>
          <h1>Новая вещь</h1>
          <p>
            Товар уйдёт в магазин <strong>{store.name}</strong> и появится в
            общем каталоге.
          </p>
        </motion.div>

        <motion.form
          className="create__form"
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <label>
            Название
            <input
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Silk Slip Mini"
            />
          </label>

          <label>
            Бренд
            <input
              required
              value={form.brand}
              onChange={(e) => set("brand", e.target.value)}
              placeholder="ARCA"
            />
          </label>

          <label>
            Категория
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <div className="create__row">
            <label>
              Размер
              <input
                required
                value={form.size}
                onChange={(e) => set("size", e.target.value)}
                placeholder="S"
              />
            </label>
            <label>
              Цвет
              <input
                required
                value={form.color}
                onChange={(e) => set("color", e.target.value)}
                placeholder="black"
              />
            </label>
            <label>
              Цена ($)
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="79.99"
              />
            </label>
          </div>

          <label>
            URL картинки (лучше w=1600+)
            <input
              value={form.imageUrl}
              onChange={(e) => set("imageUrl", e.target.value)}
              placeholder="https://images.unsplash.com/...?w=1600&q=90"
            />
          </label>

          <label>
            Состав
            <input
              value={form.material}
              onChange={(e) => set("material", e.target.value)}
              placeholder="100% шёлк"
            />
          </label>

          <label>
            Теги (через запятую)
            <input
              value={form.tags}
              onChange={(e) => set("tags", e.target.value)}
              placeholder="мини, вечер, дерзкое"
            />
          </label>

          <label>
            Описание
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Подробно о посадке, случае и как носить"
            />
          </label>

          <label className="create__check">
            <input
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => set("inStock", e.target.checked)}
            />
            В наличии
          </label>

          {error && <p className="create__error">{error}</p>}

          <button type="submit" className="btn btn--solid" disabled={saving}>
            {saving ? "Сохраняем…" : "Создать товар"}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
