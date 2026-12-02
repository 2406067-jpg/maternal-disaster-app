"use client";

import { useState } from "react";
import { Flame, LogIn, LogOut, Menu, ShoppingCart, User, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/AuthProvider";
import { useCart } from "@/providers/CartProvider";

const NAV_LINKS = [
  { label: "Beranda", href: "#" },
  { label: "Katalog", href: "#katalog" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Kontak", href: "#kontak" },
];

export interface NavbarProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
}

export function Navbar({ onOpenCart, onOpenAuth }: NavbarProps) {
  const { user, logout, ready } = useAuth();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2 text-lg font-black tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white text-zinc-950">
            <Flame className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span>
          MATERNAL<span className="text-zinc-400"> DISASTER</span>
          </span>
        </a>

        {/* desktop menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* auth */}
          {ready &&
            (user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <span className="flex items-center gap-1.5 text-sm text-zinc-400">
                  <User className="h-4 w-4" />
                  {user.name}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="hover:text-white"
                >
                  <LogOut className="h-4 w-4" /> Keluar
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onOpenAuth}
                className="hidden border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800 hover:text-white sm:inline-flex"
              >
                <LogIn className="h-4 w-4" /> Masuk
              </Button>
            ))}

          {/* cart */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onOpenCart}
            className="relative border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 hover:text-white"
            aria-label={`Keranjang, ${count} barang`}
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-zinc-950">
                {count}
              </span>
            )}
          </Button>

          {/* mobile toggle */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden hover:text-white"
            aria-label="Buka menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-zinc-800 px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* mobile auth */}
          <div className="mt-2 border-t border-zinc-800 pt-2">
            {user ? (
              <Button variant="ghost" size="sm" onClick={logout} className="w-full justify-start hover:text-white">
                <LogOut className="h-4 w-4" /> Keluar ({user.name})
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="w-full border-zinc-700"
                onClick={() => { setMenuOpen(false); onOpenAuth(); }}
              >
                <LogIn className="h-4 w-4" /> Masuk
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
