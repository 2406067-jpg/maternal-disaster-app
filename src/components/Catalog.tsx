"use client";

import { useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { ProductOrderModal } from "@/components/ProductOrderModal";
import { useCart } from "@/providers/CartProvider";
import {
  FILTERS,
  PRODUCTS,
  formatIDR,
  type Filter,
  type Product,
} from "@/lib/products";

export interface CatalogProps {
  onCheckout: () => void;
}

export function Catalog({ onCheckout }: CatalogProps) {
  const { count, subtotal, openCart } = useCart();
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);

  const visibleProducts = useMemo(
    () =>
      activeFilter === "All"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  return (
    <section id="katalog" className="border-t border-zinc-800 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <Badge variant="outline" className="mb-3 border-zinc-700 text-zinc-300">
            Katalog
          </Badge>
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Season 04 <span className="text-white">Drop</span>
          </h2>
          <p className="mt-3 text-zinc-400">
            6 potongan pilihan: hoodie, kaos, cargo pants, dan work jacket. Klik
            produk atau "Pesan" untuk membuka menu pesan, pilih ukuran, lihat
            gambar, lalu checkout.
          </p>
        </div>

        {/* filter kategori interaktif */}
        <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <Button
                key={filter}
                type="button"
                size="sm"
                variant={isActive ? "default" : "outline"}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={
                  isActive
                    ? "bg-white font-bold uppercase tracking-wide text-zinc-950 hover:bg-zinc-200"
                    : "border-zinc-700 bg-zinc-900/50 font-semibold uppercase tracking-wide text-zinc-300 hover:bg-zinc-800 hover:text-white"
                }
              >
                {filter}
              </Button>
            );
          })}
        </div>

        {/* produk grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              delay={(index % 3) * 0.06}
              onOrder={setOrderProduct}
            />
          ))}
        </div>

        {visibleProducts.length === 0 && (
          <p className="mt-10 text-center text-zinc-500">Tidak ada produk pada kategori ini.</p>
        )}

        {/* ringkasan keranjang */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 sm:flex-row">
          <p className="text-sm text-zinc-400">
            Total barang di keranjang: <span className="font-bold text-white">{count}</span>
            {count > 0 && <span className="text-zinc-500"> · {formatIDR(subtotal)}</span>}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 hover:text-white" onClick={openCart}>
              <ShoppingCart className="h-4 w-4" /> Keranjang ({count})
            </Button>
            <Button className="bg-white text-zinc-950 hover:bg-zinc-200" onClick={onCheckout} disabled={count === 0}>
              Checkout
            </Button>
          </div>
        </div>
      </div>

      {/* menu pesan interaktif */}
      <ProductOrderModal
        product={orderProduct}
        open={orderProduct !== null}
        onClose={() => setOrderProduct(null)}
        onCheckout={onCheckout}
      />
    </section>
  );
}
