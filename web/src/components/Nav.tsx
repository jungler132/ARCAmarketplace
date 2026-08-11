import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../cart";
import { useAuth } from "../auth";
import "./Nav.css";

export function Nav() {
  const { totalCount } = useCart();
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const onDark = pathname === "/";

  return (
    <motion.header
      className={onDark ? "nav nav--dark" : "nav nav--light"}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <NavLink to="/" className="nav__brand" end>
        ARCA
      </NavLink>

      <nav className="nav__links" aria-label="Основное меню">
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            isActive ? "nav__link is-active" : "nav__link"
          }
        >
          Каталог
        </NavLink>
        <NavLink
          to="/stores"
          className={({ isActive }) =>
            isActive ? "nav__link is-active" : "nav__link"
          }
        >
          Магазины
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }) =>
            isActive ? "nav__link is-active" : "nav__link"
          }
        >
          Создать
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "nav__link nav__cart is-active" : "nav__link nav__cart"
          }
        >
          Корзина
          {totalCount > 0 && <span className="nav__badge">{totalCount}</span>}
        </NavLink>
        {user ? (
          <>
            <NavLink
              to="/account"
              className={({ isActive }) =>
                isActive ? "nav__link is-active" : "nav__link"
              }
            >
              {user.name.split(" ")[0]}
            </NavLink>
            <button type="button" className="nav__link nav__btn" onClick={logout}>
              Выйти
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive ? "nav__link is-active" : "nav__link"
            }
          >
            Войти
          </NavLink>
        )}
      </nav>
    </motion.header>
  );
}
