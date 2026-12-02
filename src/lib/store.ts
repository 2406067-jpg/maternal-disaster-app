/* ----------------------- In-memory server-side store ----------------------- */
/*
 * Lightweight persistence for auth + orders without an external database.
 * Uses globalThis so the store survives dev hot-reloads in a single process.
 */
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";

import type { Order, OrderItem, CheckoutExtras } from "@/lib/checkout";

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type PublicUser = { id: string; name: string; email: string };

type Session = { token: string; userId: string; createdAt: string };

type Store = {
  users: StoredUser[];
  sessions: Session[];
  orders: Order[];
};

const globalForStore = globalThis as unknown as { __vandalStore?: Store };

function getStore(): Store {
  if (!globalForStore.__vandalStore) {
    globalForStore.__vandalStore = { users: [], sessions: [], orders: [] };
  }
  return globalForStore.__vandalStore;
}

export function toPublicUser(user: StoredUser): PublicUser {
  return { id: user.id, name: user.name, email: user.email };
}

/* ---------------------------------- auth ---------------------------------- */

export async function createUser(
  name: string,
  email: string,
  password: string
): Promise<{ user: PublicUser; token: string } | { error: string }> {
  const store = getStore();
  const normalizedEmail = email.trim().toLowerCase();

  if (!name.trim() || !normalizedEmail || password.length < 4) {
    return { error: "Nama, email, dan password (min. 4 karakter) wajib diisi." };
  }
  if (store.users.some((u) => u.email === normalizedEmail)) {
    return { error: "Email sudah terdaftar." };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user: StoredUser = {
    id: randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);

  const token = randomUUID();
  store.sessions.push({ token, userId: user.id, createdAt: new Date().toISOString() });

  return { user: toPublicUser(user), token };
}

export async function verifyLogin(
  email: string,
  password: string
): Promise<{ user: PublicUser; token: string } | { error: string }> {
  const store = getStore();
  const normalizedEmail = email.trim().toLowerCase();
  const user = store.users.find((u) => u.email === normalizedEmail);

  if (!user) return { error: "Email atau password salah." };

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return { error: "Email atau password salah." };

  const token = randomUUID();
  store.sessions.push({ token, userId: user.id, createdAt: new Date().toISOString() });

  return { user: toPublicUser(user), token };
}

export function getUserByToken(token: string | null): PublicUser | null {
  if (!token) return null;
  const store = getStore();
  const session = store.sessions.find((s) => s.token === token);
  if (!session) return null;
  const user = store.users.find((u) => u.id === session.userId);
  return user ? toPublicUser(user) : null;
}

export function destroySession(token: string | null): void {
  if (!token) return;
  const store = getStore();
  store.sessions = store.sessions.filter((s) => s.token !== token);
}

export function extractToken(request: Request): string | null {
  const header = request.headers.get("authorization") ?? request.headers.get("Authorization");
  if (!header) return null;
  const [scheme, value] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !value) return null;
  return value.trim();
}

/* --------------------------------- orders --------------------------------- */

export type CreateOrderInput = {
  userId: string | null;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  shippingOption: string;
  shippingCost: number;
  paymentMethod: string;
  items: OrderItem[];
  extras: CheckoutExtras;
  subtotal: number;
  total: number;
};

export function createOrder(input: CreateOrderInput): Order {
  const store = getStore();
  const order: Order = {
    id: `VW-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, "0")}`,
    createdAt: new Date().toISOString(),
    status: "pending_payment",
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    shippingAddress: input.shippingAddress,
    shippingOption: input.shippingOption,
    shippingCost: input.shippingCost,
    paymentMethod: input.paymentMethod,
    items: input.items,
    extras: input.extras,
    subtotal: input.subtotal,
    total: input.total,
  };
  store.orders.push(order);
  // attach userId without exposing in public type
  (order as Order & { userId: string | null }).userId = input.userId;
  return order;
}

export function listOrdersForUser(userId: string): Order[] {
  const store = getStore();
  return store.orders.filter(
    (o) => (o as Order & { userId?: string | null }).userId === userId
  );
}
