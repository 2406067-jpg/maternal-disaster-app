"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ShoppingCart, Zap } from "lucide-react";

import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCart } from "@/providers/CartProvider";
import { formatIDR, type Product } from "@/lib/products";

export interface ProductCardProps {
  product: Product;
  delay?: number;
  /** open the full order menu */
  onOrder: (product: Product) => void;
}

export function ProductCard({ product, delay = 0, onOrder }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function quickAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: "M",
      image: product.images[0],
      material: product.material,
      category: product.category,
      quantity: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <AnimatedCard delay={delay}>
      <Card className="h-full border-zinc-800 bg-zinc-900/50 transition-colors hover:border-zinc-600">
        <CardHeader className="pb-0">
          <button
            type="button"
            onClick={() => onOrder(product)}
            className="group relative flex aspect-4/5 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900"
            aria-label={`Buka menu pesan ${product.name}`}
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute left-3 top-3 flex gap-2">
              <Badge variant="secondary" className="border border-zinc-700 bg-zinc-950/80 text-zinc-200">
                {product.category}
              </Badge>
              {product.tag && (
                <Badge className="border-transparent bg-white text-zinc-950">{product.tag}</Badge>
              )}
            </div>
          </button>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-3 pt-5">
          <button type="button" onClick={() => onOrder(product)} className="text-left">
            <CardTitle className="text-lg leading-tight hover:text-white">{product.name}</CardTitle>
          </button>

          {/* spesifikasi bahan */}
          <p className="rounded-md border border-zinc-800 bg-zinc-950/60 p-3 text-xs leading-relaxed text-zinc-400">
            <span className="font-semibold uppercase tracking-wide text-zinc-300">Bahan: </span>
            {product.material}
          </p>

          <p className="text-sm text-zinc-400">{product.description}</p>

          {/* badge ukuran */}
          <div className="mt-auto">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Ukuran tersedia
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <Badge key={size} variant="outline" className="border-zinc-700 bg-zinc-950 px-2.5 py-0.5 font-mono text-zinc-300">
                  {size}
                </Badge>
              ))}
            </div>
          </div>

          {/* harga Rupiah */}
          <p className="text-xl font-black tracking-tight text-white">{formatIDR(product.price)}</p>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 pt-0">
          <Button
            type="button"
            onClick={quickAdd}
            variant="outline"
            className={`w-full border-zinc-700 ${
              added ? "border-zinc-600 bg-zinc-900 text-white" : "bg-zinc-900/50 hover:bg-zinc-800 hover:text-white"
            }`}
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
            onClick={() => onOrder(product)}
            className="w-full bg-white font-bold text-zinc-950 hover:bg-zinc-200"
          >
            <Zap className="h-4 w-4" /> Pesan
          </Button>
        </CardFooter>
      </Card>
    </AnimatedCard>
  );
}
