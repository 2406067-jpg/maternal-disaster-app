"use client";

import { Flame } from "lucide-react";

const NAV_LINKS = [
  { label: "Beranda", href: "#" },
  { label: "Katalog", href: "#katalog" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Kontak", href: "#kontak" },
];

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer id="kontak" className="mt-auto border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <a href="#" className="flex items-center gap-2 text-lg font-black tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white text-zinc-950">
              <Flame className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span>
              MATERNAL<span className="text-zinc-400">DISASTER</span>
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
            MATERNAL DISASTER — brand katalog baju streetwear modern. Urban monokrom
            putih-hitam, heavyweight fabric, limited batch release. Season 04
            drop kini tersedia.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-zinc-300">Navigasi</h3>
          <ul className="space-y-2 text-sm text-zinc-500">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-zinc-300">Kontak</h3>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li>dickifirgiawan0@gmail.com</li>
            <li>+62 838 474 73124</li>
            <li>Garut, Indonesia</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-900 px-4 py-5 text-center text-xs text-zinc-600">
        © {CURRENT_YEAR} MATERNAL DISASTER. All rights reserved. Season 04 — Urban Monochrome Drop.
      </div>
    </footer>
  );
}
