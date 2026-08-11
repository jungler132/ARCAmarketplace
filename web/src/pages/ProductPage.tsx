import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { deleteProduct, getProduct, type Product } from "../api";
import { useAuth } from "../auth";
import { useCart } from "../cart";
import { ProductImage } from "../components/ProductImage";
import "./ProductPage.css";

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const { user, token } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [added, setAdded] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  const ownsProduct =
    Boolean(user && product?.store) &&
    Boolean(user?.stores?.some((s) => s.id === product?.store?.id));

  useEffect(() => {
    const num = Number(id);
    if (Number.isNaN(num)) {
      setError("Некорректный id");
      return;
    }
    setProduct(null);
    getProduct(num)
      .then(setProduct)
      .catch((err) => setError(err.message));
  }, [id]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  async function onDelete() {
    if (!product || !token) return;
    if (!confirm(`Удалить «${product.name}»?`)) return;
    setDeleting(true);
    try {
      await deleteProduct(product.id, token);
      navigate("/shop");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка удаления");
      setDeleting(false);
    }
  }

  function onAdd() {
    if (!product || !product.inStock) return;
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  if (error && !product) {
    return (
      <div className="page product-page container">
        <p className="product-page__error">{error}</p>
        <Link to="/shop">← В каталог</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page product-page container">
        <p className="product-page__muted">Загрузка…</p>
      </div>
    );
  }

  return (
    <div className="page product-page">
      <div className="product-page__topbar container">
        <Link to="/shop" className="product-page__back">
          ← Каталог
        </Link>
        {product.store && (
          <Link
            to={`/store/${product.store.slug}`}
            className="product-page__store-link"
          >
            {product.store.name}
          </Link>
        )}
      </div>

      <motion.section
        className="product-page__stage"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <button
          type="button"
          className="product-page__frame"
          onClick={() => setLightbox(true)}
          aria-label="Открыть фото полностью"
        >
          <ProductImage
            key={product.imageUrl ?? product.id}
            src={product.imageUrl}
            alt={product.name}
            fallbackLabel="Нет фото"
            className="product-page__photo"
          />
          <span className="product-page__zoom-hint">Нажми, чтобы увеличить</span>
        </button>
      </motion.section>

      <motion.section
        className="product-page__sheet container"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="product-page__intro">
          <p className="product-page__brand">{product.brand}</p>
          <h1>{product.name}</h1>
          <p className="product-page__price">${product.price.toFixed(2)}</p>

          {product.tags?.length > 0 && (
            <ul className="product-page__tags">
              {product.tags.map((tag) => (
                <li key={tag}>
                  <Link to={`/shop?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="product-page__body">
          <div className="product-page__copy">
            {product.description && (
              <p className="product-page__desc">{product.description}</p>
            )}
            <div className="product-page__care">
              <h2>Как носить</h2>
              <p>
                Сочетай с каблуками или ботфортами из каталога. Для сетки и
                открытых спин бери бельё в тон — в разделе «Бельё» есть готовые
                комплекты.
              </p>
            </div>
          </div>

          <aside className="product-page__aside">
            <dl className="product-page__specs">
              <div>
                <dt>Категория</dt>
                <dd>{product.category}</dd>
              </div>
              <div>
                <dt>Размер</dt>
                <dd>{product.size}</dd>
              </div>
              <div>
                <dt>Цвет</dt>
                <dd>{product.color}</dd>
              </div>
              <div>
                <dt>Наличие</dt>
                <dd>{product.inStock ? "В наличии" : "Нет в наличии"}</dd>
              </div>
              {product.material && (
                <div className="product-page__specs-wide">
                  <dt>Состав</dt>
                  <dd>{product.material}</dd>
                </div>
              )}
            </dl>

            {error && <p className="product-page__error">{error}</p>}

            <div className="product-page__actions">
              <button
                type="button"
                className="btn btn--solid"
                onClick={onAdd}
                disabled={!product.inStock}
              >
                {!product.inStock
                  ? "Нет в наличии"
                  : added
                    ? "Добавлено ✓"
                    : "В корзину"}
              </button>
              <Link to="/cart" className="btn btn--outline">
                Открыть корзину
              </Link>
              {ownsProduct && (
                <button
                  type="button"
                  className="btn btn--danger"
                  onClick={onDelete}
                  disabled={deleting}
                >
                  {deleting ? "Удаление…" : "Удалить"}
                </button>
              )}
            </div>
          </aside>
        </div>
      </motion.section>

      <div className="product-page__sticky">
        <div>
          <strong>{product.name}</strong>
          <span>${product.price.toFixed(2)}</span>
        </div>
        <button
          type="button"
          className="btn btn--solid"
          onClick={onAdd}
          disabled={!product.inStock}
        >
          {added ? "Добавлено ✓" : "В корзину"}
        </button>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="product-page__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            <button
              type="button"
              className="product-page__lightbox-close"
              onClick={() => setLightbox(false)}
            >
              Закрыть
            </button>
            <img
              src={product.imageUrl ?? undefined}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
