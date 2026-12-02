"use client";

import { Gem, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const BENEFITS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Heavyweight Fabric",
    description:
      "Bahan premium 240–420gsm yang tebal, kuat, nyaman, dan tidak mudah menyusut setelah dicuci.",
    icon: ShieldCheck,
  },
  {
    title: "Limited Batch Release",
    description:
      "Setiap drop diproduksi dalam jumlah terbatas. Kalau habis, tidak ada restock batch yang sama.",
    icon: Gem,
  },
  {
    title: "Same-Day Dispatch",
    description:
      "Pesanan sebelum 14.00 WIB dikirim hari itu juga. Pengiriman cepat ke seluruh Indonesia.",
    icon: Truck,
  },
];

export function Benefits() {
  return (
    <section id="keunggulan" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mb-12 max-w-2xl">
        <Badge variant="outline" className="mb-3 border-zinc-700 text-zinc-300">
          Keunggulan Brand
        </Badge>
        <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Dibuat Keras, <span className="text-white">Dipakai Lama.</span>
        </h2>
        <p className="mt-3 text-zinc-400">
          Bukan fast fashion. Setiap potongan MATERNAL DISASTER didesain untuk
          survive rotasi harian tanpa kompromi kualitas.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {BENEFITS.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <AnimatedCard key={benefit.title} delay={index * 0.08}>
              <Card className="h-full border-zinc-800 bg-zinc-900/60 transition-colors hover:border-zinc-600">
                <CardHeader>
                  <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-zinc-400">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </AnimatedCard>
          );
        })}
      </div>
    </section>
  );
}
