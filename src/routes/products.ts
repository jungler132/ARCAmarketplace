import { Router } from "express";
import { prisma } from "../db.js";
import { requireAuth, type AuthedRequest } from "../auth.js";

export const productsRouter = Router();

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map(String).map((t) => t.trim()).filter(Boolean);
  }
  if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(String).map((t) => t.trim()).filter(Boolean);
      }
    } catch {
      return raw.split(",").map((t) => t.trim()).filter(Boolean);
    }
  }
  return [];
}

function serialize(product: {
  tags: string;
  store?: { id: number; name: string; slug: string } | null;
  [key: string]: unknown;
}) {
  const { store, ...rest } = product;
  return {
    ...rest,
    tags: parseTags(product.tags),
    store: store
      ? { id: store.id, name: store.name, slug: store.slug }
      : null,
  };
}

const storeSelect = { id: true, name: true, slug: true };

productsRouter.get("/", async (req, res) => {
  const { category, brand, inStock, tag, store } = req.query;

  const products = await prisma.product.findMany({
    where: {
      ...(typeof category === "string" ? { category } : {}),
      ...(typeof brand === "string" ? { brand } : {}),
      ...(typeof store === "string" ? { store: { slug: store } } : {}),
      ...(inStock === "true" || inStock === "false"
        ? { inStock: inStock === "true" }
        : {}),
    },
    include: { store: { select: storeSelect } },
    orderBy: { id: "asc" },
  });

  let result = products.map(serialize);

  if (typeof tag === "string" && tag.trim()) {
    const needle = tag.trim().toLowerCase();
    result = result.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === needle),
    );
  }

  res.json(result);
});

productsRouter.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Некорректный id" });
    return;
  }

  const product = await prisma.product.findUnique({
    where: { id },
    include: { store: { select: storeSelect } },
  });
  if (!product) {
    res.status(404).json({ error: "Товар не найден" });
    return;
  }

  res.json(serialize(product));
});

productsRouter.post("/", requireAuth, async (req: AuthedRequest, res) => {
  const {
    name,
    brand,
    category,
    size,
    color,
    price,
    inStock,
    description,
    imageUrl,
    material,
    tags,
  } = req.body ?? {};

  if (!name || !brand || !category || !size || !color || price == null) {
    res.status(400).json({
      error: "Нужны поля: name, brand, category, size, color, price",
    });
    return;
  }

  const store = await prisma.store.findFirst({
    where: { ownerId: req.user!.id },
  });
  if (!store) {
    res.status(400).json({
      error: "Сначала создай магазин — без него нельзя добавлять товары",
    });
    return;
  }

  const product = await prisma.product.create({
    data: {
      name,
      brand,
      category,
      size,
      color,
      price: Number(price),
      inStock: inStock ?? true,
      description: description ?? null,
      imageUrl: imageUrl ?? null,
      material: material ?? null,
      tags: JSON.stringify(parseTags(tags)),
      storeId: store.id,
    },
    include: { store: { select: storeSelect } },
  });

  res.status(201).json(serialize(product));
});

productsRouter.put("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Некорректный id" });
    return;
  }

  const existing = await prisma.product.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!existing) {
    res.status(404).json({ error: "Товар не найден" });
    return;
  }
  if (!existing.store || existing.store.ownerId !== req.user!.id) {
    res.status(403).json({ error: "Можно редактировать только товары своего магазина" });
    return;
  }

  const {
    name,
    brand,
    category,
    size,
    color,
    price,
    inStock,
    description,
    imageUrl,
    material,
    tags,
  } = req.body ?? {};

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(name !== undefined ? { name } : {}),
      ...(brand !== undefined ? { brand } : {}),
      ...(category !== undefined ? { category } : {}),
      ...(size !== undefined ? { size } : {}),
      ...(color !== undefined ? { color } : {}),
      ...(price !== undefined ? { price: Number(price) } : {}),
      ...(inStock !== undefined ? { inStock } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(imageUrl !== undefined ? { imageUrl } : {}),
      ...(material !== undefined ? { material } : {}),
      ...(tags !== undefined ? { tags: JSON.stringify(parseTags(tags)) } : {}),
    },
    include: { store: { select: storeSelect } },
  });

  res.json(serialize(product));
});

productsRouter.delete("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Некорректный id" });
    return;
  }

  const existing = await prisma.product.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!existing) {
    res.status(404).json({ error: "Товар не найден" });
    return;
  }
  if (!existing.store || existing.store.ownerId !== req.user!.id) {
    res.status(403).json({ error: "Можно удалять только товары своего магазина" });
    return;
  }

  await prisma.product.delete({ where: { id } });
  res.status(204).send();
});
