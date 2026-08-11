import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../auth";
import "./Auth.css";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("mila@arca.shop");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await login(email, password);
      navigate("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка входа");
      setSaving(false);
    }
  }

  return (
    <div className="page auth">
      <div className="container auth__inner">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="auth__eyebrow">Account</p>
          <h1>Вход</h1>
          <p className="auth__hint">
            Демо: mila@arca.shop / demo1234
          </p>
        </motion.div>

        <motion.form
          className="auth__form"
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          <label>
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Пароль
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p className="auth__error">{error}</p>}
          <button type="submit" className="btn btn--solid" disabled={saving}>
            {saving ? "Входим…" : "Войти"}
          </button>
          <p className="auth__switch">
            Нет аккаунта? <Link to="/register">Регистрация</Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}
