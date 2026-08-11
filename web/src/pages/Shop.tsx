import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getProducts, type Product } from "../api";
import { ProductGrid } from "../components/ProductGrid";
import { CATEGORIES, QUICK_TAGS } from "../labels";
import "./Shop.css";

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState(searchParams.get("tag") ?? "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fromUrl = searchParams.get("tag") ?? "";
    setTag(fromUrl);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    setError("");
    getProducts({
      ...(category ? { category } : {}),
      ...(tag ? { tag } : {}),
    })
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category, tag]);

  const title = useMemo(() => {
    if (tag) return `#${tag}`;
    return CATEGORIES.find((c) => c.value === category)?.label ?? "Все";
  }, [category, tag]);

  function chooseCategory(value: string) {
    setCategory(value);
    setTag("");
    setSearchParams({});
  }

  function chooseTag(value: string) {
    setCategory("");
    setTag(value);
    setSearchParams(value ? { tag: value } : {});
  }

  return (
    <div className="page shop">
      <div className="container shop__inner">
        <motion.header
          className="shop__header"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="shop__eyebrow">Каталог</p>
          <h1>{title}</h1>
          <p className="shop__count">
            {loading ? "Загрузка…" : `${products.length} позиций`}
          </p>
        </motion.header>

        <div className="shop__filters" role="tablist" aria-label="Категории">
          {CATEGORIES.map((item) => (
            <button
              key={item.value || "all"}
              type="button"
              role="tab"
              aria-selected={!tag && category === item.value}
              className={
                !tag && category === item.value
                  ? "shop__filter is-active"
                  : "shop__filter"
              }
              onClick={() => chooseCategory(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="shop__tags" aria-label="Теги">
          {QUICK_TAGS.map((item) => (
            <button
              key={item}
              type="button"
              className={tag === item ? "shop__tag is-active" : "shop__tag"}
              onClick={() => chooseTag(tag === item ? "" : item)}
            >
              #{item}
            </button>
          ))}
        </div>

        {error && <p className="shop__error">{error}</p>}
        {!loading && !error && <ProductGrid products={products} />}
      </div>
    </div>
  );
}
