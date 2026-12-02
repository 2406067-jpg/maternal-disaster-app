"use client";

import { ArrowRight, Sparkles } from "lucide-react";

import { Spotlight } from "@/components/aceternity/Spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800">
      {/* Spotlight di belakang konten */}
      <Spotlight className="-top-40 left-0 md:-top-24 md:left-32" fill="#ffffff" fillOpacity={0.25} />

      {/* Watermark Logo Maternal Disaster Transparan di Kanan Atas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-4 sm:top-6 sm:right-10 lg:top-8 lg:right-16"
      >
        <img
          src="/maternal_bg.webp"
          alt=""
          className="h-52 w-52 object-contain invert mix-blend-screen opacity-15 sm:h-72 sm:w-72 lg:h-85 lg:w-85"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
        <Badge
          variant="secondary"
          className="mb-6 border border-zinc-700 bg-zinc-900 px-3 py-1 text-zinc-200"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Season 04 — Urban Monochrome Drop
        </Badge>

        <h1 className="max-w-4xl text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Streetwear.
          </span>{" "}
          <span className="bg-linear-to-r from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
            Maternal
          </span>
          <br />
          <span className="text-zinc-500">DISASTER.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Distorsi, asap, dan estetika gelap tanpa filter.
           Katalog resmi MATERNAL DISASTER 
           hadir bawa 24 rilisan keras siap pakai di jalanan.
          Rilis sekali, habis ya tamat. Cek katalog, pilih amunisi lo.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="bg-white font-bold uppercase tracking-wide text-zinc-950 hover:bg-zinc-200"
            asChild
          >
            <a href="#katalog">
              Lihat Katalog
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-zinc-700 bg-zinc-900/50 font-bold uppercase tracking-wide hover:bg-zinc-800 hover:text-white"
            asChild
          >
            <a href="#keunggulan">Kenapa MATERNAL</a>
          </Button>
        </div>

        {/* quick stats */}
        <div className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-zinc-800 pt-8">
          <div>
            <p className="text-2xl font-black text-white">240+</p>
            <p className="text-xs uppercase tracking-wider text-zinc-500">GSM Min.</p>
          </div>
          <div>
            <p className="text-2xl font-black text-white">18</p>
            <p className="text-xs uppercase tracking-wider text-zinc-500">Drop Pieces</p>
          </div>
          <div>
            <p className="text-2xl font-black text-white">24 Jam</p>
            <p className="text-xs uppercase tracking-wider text-zinc-500">Dispatch</p>
          </div>
        </div>
      </div>
    </section>
  );
}