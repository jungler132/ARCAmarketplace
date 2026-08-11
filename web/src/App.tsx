import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { ProductPage } from "./pages/ProductPage";
import { CreateProduct } from "./pages/CreateProduct";
import { Cart } from "./pages/Cart";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Account } from "./pages/Account";
import { StorePage } from "./pages/StorePage";
import { StoresPage } from "./pages/StoresPage";

export default function App() {
  const location = useLocation();
  const hideFooter = location.pathname === "/";

  return (
    <div className="app-shell">
      <Nav />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          className="app-main"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/create" element={<CreateProduct />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/account" element={<Account />} />
            <Route path="/stores" element={<StoresPage />} />
            <Route path="/store/:slug" element={<StorePage />} />
          </Routes>
          {!hideFooter && <Footer />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
