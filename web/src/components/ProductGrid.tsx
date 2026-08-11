import { ProductCard } from "./ProductCard";
import type { Product } from "../api";
import "./ProductGrid.css";

type Props = {
  products: Product[];
};

export function ProductGrid({ products }: Props) {
  if (!products.length) {
    return <p className="product-grid__empty">Пока пусто — добавь первую вещь.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
