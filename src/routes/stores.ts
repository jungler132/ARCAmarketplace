import { Router } from "express";
import { prisma } from "../db.js";
import { requireAuth, type AuthedRequest } from "../auth.js";

export const storesRouter = Router();

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || `store-${Date.now()}`;
}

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

function serializeProduct(product: {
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

storesRouter.get("/", async (_req, res) => {
  const stores = await prisma.store.findMany({
    include: {
      _count: { select: { products: true } },
      owner: { select: { name: true } },
    },
    orderBy: { id: "asc" },
  });

  res.json(
    stores.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      description: s.description,
      ownerName: s.owner.name,
      productsCount: s._count.products,
      createdAt: s.createdAt,
    })),
  );
});

storesRouter.get("/:slug", async (req, res) => {
  const store = await prisma.store.findUnique({
    where: { slug: req.params.slug },
    include: {
      owner: { select: { id: true, name: true } },
      products: { orderBy: { id: "asc" } },
    },
  });

  if (!store) {
    res.status(404).json({ error: "Магазин не найден" });
    return;
  }

  res.json({
    id: store.id,
    name: store.name,
    slug: store.slug,
    description: store.description,
    ownerName: store.owner.name,
    createdAt: store.createdAt,
    products: store.products.map((p) =>
      serializeProduct({ ...p, store: { id: store.id, name: store.name, slug: store.slug } }),
    ),
  });
});

storesRouter.post("/", requireAuth, async (req: AuthedRequest, res) => {
  const { name, description, slug } = req.body ?? {};
  if (!name?.trim()) {
    res.status(400).json({ error: "Нужно название магазина" });
    return;
  }

  const existingOwned = await prisma.store.findFirst({
    where: { ownerId: req.user!.id },
  });
  if (existingOwned) {
    res.status(409).json({
      error: "У тебя уже есть магазин",
      store: {
        id: existingOwned.id,
        name: existingOwned.name,
        slug: existingOwned.slug,
      },
    });
    return;
  }

  let base = slugify(String(slug || name));
  let finalSlug = base;
  let i = 1;
  while (await prisma.store.findUnique({ where: { slug: finalSlug } })) {
    finalSlug = `${base}-${i++}`;
  }

  const store = await prisma.store.create({
    data: {
      name: String(name).trim(),
      slug: finalSlug,
      description: description?.trim() || null,
      ownerId: req.user!.id,
    },
  });

  res.status(201).json(store);
});
