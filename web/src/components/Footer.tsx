import { Link } from "react-router-dom";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__logo">ARCA</p>
          <p className="site-footer__tag">
            Маркетплейс женской одежды — мини, вечер и бельё от независимых
            магазинов.
          </p>
        </div>

        <div className="site-footer__cols">
          <div>
            <p className="site-footer__label">Витрина</p>
            <Link to="/shop">Каталог</Link>
            <Link to="/stores">Магазины</Link>
            <Link to="/cart">Корзина</Link>
          </div>
          <div>
            <p className="site-footer__label">Для продавцов</p>
            <Link to="/register">Регистрация</Link>
            <Link to="/account">Кабинет</Link>
            <Link to="/create">Добавить товар</Link>
          </div>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} ARCA</span>
        <span>Учебный проект · Node + React</span>
      </div>
    </footer>
  );
}
