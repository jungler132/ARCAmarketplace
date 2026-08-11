import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../auth";
import "./Auth.css";

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await register(name, email, password);
      navigate("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка регистрации");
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
          <h1>Регистрация</h1>
          <p className="auth__hint">
            Создай аккаунт — потом открой свой магазин и добавляй вещи.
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
            Имя
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mila"
            />
          </label>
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
              minLength={6}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p className="auth__error">{error}</p>}
          <button type="submit" className="btn btn--solid" disabled={saving}>
            {saving ? "Создаём…" : "Зарегистрироваться"}
          </button>
          <p className="auth__switch">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}
