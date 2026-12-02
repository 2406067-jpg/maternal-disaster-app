"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, LogIn, ShoppingBag } from "lucide-react";

import { Modal } from "@/components/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/AuthProvider";
import { useCart } from "@/providers/CartProvider";
import {
  GIFT_WRAPPING_COST,
  INSURANCE_COST,
  PAYMENT_METHODS,
  SHIPPING_OPTIONS,
  type CheckoutExtras,
  type Order,
} from "@/lib/checkout";
import { formatIDR } from "@/lib/products";

export interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  /** invoked when an unauthenticated user tries to checkout */
  onRequireAuth: () => void;
}

export function CheckoutModal({ open, onClose, onRequireAuth }: CheckoutModalProps) {
  const { user, token } = useAuth();
  const { items, subtotal, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingOption, setShippingOption] = useState(SHIPPING_OPTIONS[0].id);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [extras, setExtras] = useState<CheckoutExtras>({
    giftWrapping: false,
    insurance: false,
    note: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  const shipping = SHIPPING_OPTIONS.find((s) => s.id === shippingOption) ?? SHIPPING_OPTIONS[0];
  const extrasCost =
    (extras.giftWrapping ? GIFT_WRAPPING_COST : 0) + (extras.insurance ? INSURANCE_COST : 0);
  const total = subtotal + shipping.cost + extrasCost;

  const inputClass =
    "w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500";

  // prefill from logged-in user
  const effectiveName = customerName || user?.name || "";
  const effectiveEmail = customerEmail || user?.email || "";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!user) {
      onRequireAuth();
      return;
    }
    if (items.length === 0) {
      setError("Keranjang kosong.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          customerName: effectiveName,
          customerEmail: effectiveEmail,
          shippingAddress,
          shippingOption: shipping.id,
          shippingCost: shipping.cost,
          paymentMethod,
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            size: i.size,
            image: i.image,
          })),
          extras,
          subtotal,
          total,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Gagal membuat pesanan.");
        setLoading(false);
        return;
      }

      setOrder(data.order as Order);
      clearCart();
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  /* ------------------------------ success view ---------------------------- */
  if (order) {
    return (
      <Modal open={open} onClose={onClose} size="md" title="Pesanan Dibuat" hideClose={false}>
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <CheckCircle2 className="h-14 w-14 text-white" />
          <div>
            <p className="text-lg font-bold">Terima kasih, {order.customerName}!</p>
            <p className="text-sm text-zinc-400">Pesanan kamu telah diterima.</p>
          </div>
          <div className="w-full space-y-2 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-left text-sm">
            <Row label="ID Pesanan" value={order.id} />
            <Row label="Status" value={order.status} />
            <Row label="Item" value={`${order.items.reduce((n, i) => n + i.quantity, 0)} barang`} />
            <Row label="Subtotal" value={formatIDR(order.subtotal)} />
            <Row label="Ongkir" value={formatIDR(order.shippingCost)} />
            <div className="mt-2 flex items-center justify-between border-t border-zinc-800 pt-2 text-base">
              <span className="font-semibold">Total Pembayaran</span>
              <span className="font-black text-white">{formatIDR(order.total)}</span>
            </div>
          </div>
          <Button className="w-full bg-white text-zinc-950 hover:bg-zinc-200" onClick={onClose}>
            Selesai
          </Button>
        </div>
      </Modal>
    );
  }

  /* -------------------------------- form view ----------------------------- */
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Checkout"
      description="Lengkapi data pengiriman, pilih opsi, dan lihat total pembayaran."
    >
      {!user && (
        <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-zinc-700 bg-zinc-900 p-3">
          <p className="text-sm text-zinc-300">Kamu perlu masuk untuk melanjutkan checkout.</p>
          <Button size="sm" className="bg-white text-zinc-950 hover:bg-zinc-200" onClick={onRequireAuth}>
            <LogIn className="h-4 w-4" /> Masuk
          </Button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* order summary */}
        <section className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <ShoppingBag className="h-3.5 w-3.5" /> Ringkasan Pesanan
          </p>
          <ul className="max-h-40 space-y-1 overflow-y-auto text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-2">
                <span className="text-zinc-300">
                  {i.name} <span className="text-zinc-500">({i.size}) ×{i.quantity}</span>
                </span>
                <span className="whitespace-nowrap">{formatIDR(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* customer + shipping */}
        <section className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Nama Penerima</label>
            <input
              className={inputClass}
              value={effectiveName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Nama kamu"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Email</label>
            <input
              type="email"
              className={inputClass}
              value={effectiveEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="kamu@email.com"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-zinc-400">Alamat Pengiriman</label>
            <textarea
              className={`${inputClass} min-h-16`}
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="Jalan, kota, kode pos"
              required
            />
          </div>
        </section>

        {/* shipping options (menu tambahan opsi) */}
        <section>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Opsi Pengiriman
          </p>
          <div className="grid gap-2">
            {SHIPPING_OPTIONS.map((s) => (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 transition-colors ${
                  shippingOption === s.id ? "border-white bg-zinc-900" : "border-zinc-800 hover:border-zinc-600"
                }`}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="shipping"
                    value={s.id}
                    checked={shippingOption === s.id}
                    onChange={() => setShippingOption(s.id)}
                    className="accent-white"
                  />
                  <span>
                    <span className="block text-sm font-semibold">{s.label}</span>
                    <span className="block text-xs text-zinc-500">{s.description} · {s.eta}</span>
                  </span>
                </span>
                <span className="whitespace-nowrap text-sm font-bold">
                  {s.cost === 0 ? "Gratis" : formatIDR(s.cost)}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* payment method */}
        <section>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Metode Pembayaran
          </p>
          <div className="grid grid-cols-2 gap-2">
            {PAYMENT_METHODS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPaymentMethod(p.id)}
                aria-pressed={paymentMethod === p.id}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  paymentMethod === p.id ? "border-white bg-zinc-900" : "border-zinc-800 hover:border-zinc-600"
                }`}
              >
                <span className="block text-sm font-semibold">{p.label}</span>
                <span className="block text-xs text-zinc-500">{p.description}</span>
              </button>
            ))}
          </div>
        </section>

        {/* extra options */}
        <section className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Opsi Tambahan
          </p>
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-800 p-3">
            <span className="text-sm">Gift wrapping</span>
            <span className="flex items-center gap-2">
              <span className="text-xs text-zinc-500">+{formatIDR(GIFT_WRAPPING_COST)}</span>
              <input
                type="checkbox"
                checked={extras.giftWrapping}
                onChange={(e) => setExtras((x) => ({ ...x, giftWrapping: e.target.checked }))}
                className="accent-white"
              />
            </span>
          </label>
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-800 p-3">
            <span className="text-sm">Asuransi pengiriman</span>
            <span className="flex items-center gap-2">
              <span className="text-xs text-zinc-500">+{formatIDR(INSURANCE_COST)}</span>
              <input
                type="checkbox"
                checked={extras.insurance}
                onChange={(e) => setExtras((x) => ({ ...x, insurance: e.target.checked }))}
                className="accent-white"
              />
            </span>
          </label>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Catatan pesanan</label>
            <textarea
              className={`${inputClass} min-h-16`}
              value={extras.note}
              onChange={(e) => setExtras((x) => ({ ...x, note: e.target.value }))}
              placeholder="Catatan untuk penjual/pengiriman..."
            />
          </div>
        </section>

        {/* payment total */}
        <section className="space-y-1.5 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-sm">
          <Row label="Subtotal" value={formatIDR(subtotal)} />
          <Row label={`Ongkir (${shipping.label})`} value={shipping.cost === 0 ? "Gratis" : formatIDR(shipping.cost)} />
          {extrasCost > 0 && <Row label="Opsi tambahan" value={formatIDR(extrasCost)} />}
          <div className="mt-2 flex items-center justify-between border-t border-zinc-800 pt-3">
            <span className="font-semibold">Total Pembayaran</span>
            <span className="text-xl font-black text-white">{formatIDR(total)}</span>
          </div>
          <Badge variant="outline" className="mt-1 border-zinc-700 text-zinc-400">
            {PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.label}
          </Badge>
        </section>

        {error && (
          <p className="rounded-md border border-red-900/50 bg-red-950/40 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-full bg-white text-zinc-950 hover:bg-zinc-200">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
          Bayar {formatIDR(total)}
        </Button>
      </form>
    </Modal>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-zinc-400">{label}</span>
      <span>{value}</span>
    </div>
  );
}
