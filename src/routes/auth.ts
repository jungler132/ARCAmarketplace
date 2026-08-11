import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../db.js";
import { requireAuth, signToken, type AuthedRequest } from "../auth.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { email, password, name } = req.body ?? {};

  if (!email || !password || !name) {
    res.status(400).json({ error: "Нужны email, password и name" });
    return;
  }

  if (String(password).length < 6) {
    res.status(400).json({ error: "Пароль минимум 6 символов" });
    return;
  }

  const existing = await prisma.user.findUnique({
    where: { email: String(email).toLowerCase().trim() },
  });
  if (existing) {
    res.status(409).json({ error: "Email уже зарегистрирован" });
    return;
  }

  const hash = await bcrypt.hash(String(password), 10);
  const user = await prisma.user.create({
    data: {
      email: String(email).toLowerCase().trim(),
      password: hash,
      name: String(name).trim(),
    },
  });

  const payload = { id: user.id, email: user.email, name: user.name };
  res.status(201).json({ user: payload, token: signToken(payload) });
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    res.status(400).json({ error: "Нужны email и password" });
    return;
  }

  const user = await prisma.user.findUnique({
    where: { email: String(email).toLowerCase().trim() },
  });
  if (!user) {
    res.status(401).json({ error: "Неверный email или пароль" });
    return;
  }

  const ok = await bcrypt.compare(String(password), user.password);
  if (!ok) {
    res.status(401).json({ error: "Неверный email или пароль" });
    return;
  }

  const payload = { id: user.id, email: user.email, name: user.name };
  res.json({ user: payload, token: signToken(payload) });
});

authRouter.get("/me", requireAuth, async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    include: { stores: true },
  });
  if (!user) {
    res.status(404).json({ error: "Пользователь не найден" });
    return;
  }

  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    stores: user.stores.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      description: s.description,
    })),
  });
});
