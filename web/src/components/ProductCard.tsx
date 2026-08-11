import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Product } from "../api";
import { ProductImage } from "./ProductImage";
import "./ProductCard.css";

type Props = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: Props) {
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.36),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link to={`/product/${product.id}`} className="product-card__link">
        <div className="product-card__media">
          <ProductImage
            src={product.imageUrl}
            alt={product.name}
            fallbackLabel={product.brand}
          />
          {!product.inStock && (
            <span className="product-card__badge">Нет в наличии</span>
          )}
        </div>
        <div className="product-card__meta">
          <p className="product-card__brand">{product.brand}</p>
          <h3 className="product-card__name">{product.name}</h3>
          {product.tags?.length > 0 && (
            <p className="product-card__tags">
              {product.tags.slice(0, 3).join(" · ")}
            </p>
          )}
          <p className="product-card__price">
            ${product.price.toFixed(2)}
            <span>· {product.size}</span>
          </p>
        </div>
      </Link>
      {product.store && (
        <Link to={`/store/${product.store.slug}`} className="product-card__store">
          Магазин: {product.store.name}
        </Link>
      )}
    </motion.article>
  );
}
