import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../cart";
import { ProductImage } from "../components/ProductImage";
import "./Cart.css";

export function Cart() {
  const { items, totalPrice, setQty, remove, clear } = useCart();

  return (
    <div className="page cart">
      <div className="container cart__inner">
        <motion.header
          className="cart__header"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="cart__eyebrow">Bag</p>
          <h1>Корзина</h1>
        </motion.header>

        {!items.length ? (
          <div className="cart__empty">
            <p>Пока пусто. Загляни в каталог — там мини, бельё и каблуки.</p>
            <Link to="/shop" className="btn btn--solid">
              В каталог
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart__list">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="cart__row">
                  <Link to={`/product/${product.id}`} className="cart__thumb">
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.name}
                      fallbackLabel={product.brand}
                    />
                  </Link>
                  <div className="cart__meta">
                    <p className="cart__brand">{product.brand}</p>
                    <Link to={`/product/${product.id}`} className="cart__name">
                      {product.name}
                    </Link>
                    <p className="cart__size">
                      {product.size} · {product.color}
                    </p>
                    <div className="cart__controls">
                      <button
                        type="button"
                        aria-label="Меньше"
                        onClick={() =>
                          qty <= 1
                            ? remove(product.id)
                            : setQty(product.id, qty - 1)
                        }
                      >
                        −
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        aria-label="Больше"
                        onClick={() => setQty(product.id, qty + 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="cart__remove"
                        onClick={() => remove(product.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                  <p className="cart__price">
                    ${(product.price * qty).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="cart__footer">
              <div>
                <p className="cart__total-label">Итого</p>
                <p className="cart__total">${totalPrice.toFixed(2)}</p>
              </div>
              <div className="cart__actions">
                <button type="button" className="btn btn--ghost-dark" onClick={clear}>
                  Очистить
                </button>
                <button type="button" className="btn btn--solid">
                  Оформить (демо)
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
