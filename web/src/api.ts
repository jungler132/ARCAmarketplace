export type StoreRef = {
  id: number;
  name: string;
  slug: string;
};

export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  size: string;
  color: string;
  price: number;
  inStock: boolean;
  description: string | null;
  material: string | null;
  tags: string[];
  imageUrl: string | null;
  store: StoreRef | null;
  createdAt: string;
  updatedAt: string;
};

export type ProductInput = {
  name: string;
  brand: string;
  category: string;
  size: string;
  color: string;
  price: number;
  inStock?: boolean;
  description?: string;
  imageUrl?: string;
  material?: string;
  tags?: string[];
};

export type User = {
  id: number;
  email: string;
  name: string;
  stores?: StoreRef[];
};

export type Store = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  ownerName?: string;
  productsCount?: number;
  products?: Product[];
  createdAt?: string;
};

const BASE = "/api";

function authHeaders(token?: string | null): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

export async function getProducts(params?: {
  category?: string;
  brand?: string;
  inStock?: boolean;
  tag?: string;
  store?: string;
}): Promise<Product[]> {
  const q = new URLSearchParams();
  if (params?.category) q.set("category", params.category);
  if (params?.brand) q.set("brand", params.brand);
  if (params?.inStock !== undefined) q.set("inStock", String(params.inStock));
  if (params?.tag) q.set("tag", params.tag);
  if (params?.store) q.set("store", params.store);

  const res = await fetch(`${BASE}/products?${q}`);
  if (!res.ok) throw new Error("Не удалось загрузить товары");
  return res.json();
}

export async function getProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error("Товар не найден");
  return res.json();
}

export async function createProduct(
  data: ProductInput,
  token: string,
): Promise<Product> {
  const res = await fetch(`${BASE}/products`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Ошибка создания");
  }
  return res.json();
}

export async function deleteProduct(id: number, token: string): Promise<void> {
  const res = await fetch(`${BASE}/products/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Не удалось удалить");
  }
}

export async function register(data: {
  email: string;
  password: string;
  name: string;
}): Promise<{ user: User; token: string }> {
  const res = await fetch(`${BASE}/auth/register`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Ошибка регистрации");
  }
  return res.json();
}

export async function login(data: {
  email: string;
  password: string;
}): Promise<{ user: User; token: string }> {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Ошибка входа");
  }
  return res.json();
}

export async function getMe(token: string): Promise<User> {
  const res = await fetch(`${BASE}/auth/me`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error("Сессия недействительна");
  return res.json();
}

export async function getStores(): Promise<Store[]> {
  const res = await fetch(`${BASE}/stores`);
  if (!res.ok) throw new Error("Не удалось загрузить магазины");
  return res.json();
}

export async function getStore(slug: string): Promise<Store> {
  const res = await fetch(`${BASE}/stores/${slug}`);
  if (!res.ok) throw new Error("Магазин не найден");
  return res.json();
}

export async function createStore(
  data: { name: string; description?: string; slug?: string },
  token: string,
): Promise<Store> {
  const res = await fetch(`${BASE}/stores`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Не удалось создать магазин");
  }
  return res.json();
}
