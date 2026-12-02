"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus, Ruler, ShoppingCart, Zap } from "lucide-react";

import { Modal } from "@/components/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/providers/CartProvider";
import { formatIDR, type Product } from "@/lib/products";

export interface ProductOrderModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  /** called after item added, for checkout flow */
  onCheckout?: () => void;
}

export function ProductOrderModal({
  product,
  open,
  onClose,
  onCheckout,
}: ProductOrderModalProps) {
  const { addItem, openCart } = useCart();
  const [size, setSize] = useState<string>("M");
  const [quantity, setQuantity] = useState(1);
  const [showSize, setShowSize] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const mainImage = product.images[activeImage] ?? product.images[0];

  function addToCart() {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size,
      image: product.images[0],
      material: product.material,
      category: product.category,
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  function handleAdd() {
    addToCart();
    openCart();
  }

  function handleCheckout() {
    addToCart();
    onClose();
    onCheckout?.();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="xl"
      title={product.name}
      description={`${product.category} · ${formatIDR(product.price)}`}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* ----------------------------- Gallery ----------------------------- */}
        <div className="space-y-3">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {product.tag && (
              <Badge className="absolute left-3 top-3 border-transparent bg-white text-zinc-950">
                {product.tag}
              </Badge>
            )}
          </div>

          {/* thumbnails */}
          <div className="flex flex-wrap gap-2">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`Lihat gambar ${i + 1}`}
                className={`relative h-16 w-16 overflow-hidden rounded-lg border transition-colors ${
                  activeImage === i ? "border-white" : "border-zinc-800 hover:border-zinc-600"
                }`}
              >
                <Image src={img} alt={`${product.name} ${i + 1}`} fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>

          {/* Full image gallery revealed when "Tampilkan Ukuran" clicked */}
          {showSize && product.images.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Semua gambar produk
              </p>
              <div className="grid grid-cols-3 gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={`gal-${img}`}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className="relative aspect-square overflow-hidden rounded-lg border border-zinc-800"
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ------------------------------ Details ---------------------------- */}
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-zinc-400">{product.description}</p>

          {/* material spec */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 text-xs leading-relaxed text-zinc-300">
            <span className="font-semibold uppercase tracking-wide text-zinc-400">Bahan: </span>
            {product.material}
          </div>

          {/* Tampilkan Ukuran */}
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowSize((v) => !v)}
            aria-expanded={showSize}
            className="w-full border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800 hover:text-white"
          >
            <Ruler className="h-4 w-4" />
            Tampilkan Ukuran
            <Plus className={`h-4 w-4 transition-transform ${showSize ? "rotate-45" : ""}`} />
          </Button>

          {showSize && (
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Pilih ukuran
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`rounded-md border px-3 py-1.5 font-mono text-sm transition-colors ${
                      size === s
                        ? "border-white bg-white text-zinc-950"
                        : "border-zinc-700 text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {/* simple size guide */}
              <p className="mt-3 text-[11px] text-zinc-500">
                Panduan ukuran (cm) — S: 96·66 · M: 100·70 · L: 104·74 · XL: 108·78 (Dada × Panjang)
              </p>
            </div>
          )}

          {/* badge ukuran tersedia */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Ukuran tersedia:
            </span>
            {product.sizes.map((s) => (
              <Badge key={s} variant="outline" className="border-zinc-700 font-mono text-zinc-300">
                {s}
              </Badge>
            ))}
          </div>

          {/* quantity */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-400">Jumlah</span>
            <div className="flex items-center rounded-lg border border-zinc-800">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-zinc-400 transition-colors hover:text-white"
                aria-label="Kurangi"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-mono text-sm">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-zinc-400 transition-colors hover:text-white"
                aria-label="Tambah"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* total */}
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2">
            <span className="text-sm text-zinc-400">Subtotal</span>
            <span className="text-lg font-black text-white">
              {formatIDR(product.price * quantity)}
            </span>
          </div>

          {/* actions */}
          <div className="mt-auto flex flex-col gap-2">
            <Button
              type="button"
              onClick={handleAdd}
              className="w-full bg-white font-bold text-zinc-950 hover:bg-zinc-200"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Ditambahkan!
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" /> Tambah ke Keranjang
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCheckout}
              className="w-full border-zinc-700 bg-zinc-900/50 font-bold hover:bg-zinc-800 hover:text-white"
            >
              <Zap className="h-4 w-4" /> Checkout Sekarang
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
