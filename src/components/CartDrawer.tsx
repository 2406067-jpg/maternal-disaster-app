"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingCart, Trash2, Zap } from "lucide-react";

import { Modal } from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { useCart } from "@/providers/CartProvider";
import { formatIDR } from "@/lib/products";

export interface CartDrawerProps {
  onCheckout: () => void;
}

export function CartDrawer({ onCheckout }: CartDrawerProps) {
  const { items, isOpen, closeCart, setQuantity, removeItem, clearCart, subtotal, count } =
    useCart();

  return (
    <Modal
      open={isOpen}
      onClose={closeCart}
      size="md"
      title="Keranjang"
      description={count > 0 ? `${count} barang dipilih` : "Belum ada barang"}
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <ShoppingCart className="h-10 w-10 text-zinc-600" />
          <p className="text-sm text-zinc-400">Keranjang kamu kosong.</p>
          <Button variant="outline" className="border-zinc-700" onClick={closeCart}>
            Lanjut Belanja
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.key}
                className="flex gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-zinc-800 bg-zinc-900">
                  <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-zinc-500">
                        {item.category} · Ukuran {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label="Hapus"
                      className="rounded p-1 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center rounded-md border border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setQuantity(item.key, item.quantity - 1)}
                        className="p-1.5 text-zinc-400 transition-colors hover:text-white"
                        aria-label="Kurangi"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.key, item.quantity + 1)}
                        className="p-1.5 text-zinc-400 transition-colors hover:text-white"
                        aria-label="Tambah"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="font-bold">{formatIDR(item.price * item.quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-2 border-t border-zinc-800 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Subtotal</span>
              <span className="text-lg font-black">{formatIDR(subtotal)}</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 border-zinc-700"
                onClick={clearCart}
              >
                Kosongkan
              </Button>
              <Button className="flex-1 bg-white text-zinc-950 hover:bg-zinc-200" onClick={onCheckout}>
                <Zap className="h-4 w-4" /> Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
