"use client";

import { useState } from "react";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Catalog } from "@/components/Catalog";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { AuthModal } from "@/components/AuthModal";
import { Providers } from "@/providers/Providers";
import { useCart } from "@/providers/CartProvider";

export default function Home() {
  return (
    <Providers>
      <App />
    </Providers>
  );
}

function App() {
  const { openCart, closeCart } = useCart();
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  function openCheckout() {
    closeCart();
    setCheckoutOpen(true);
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      <Navbar onOpenCart={openCart} onOpenAuth={() => setAuthOpen(true)} />

      <main>
        <Hero />
        <Benefits />
        <Catalog onCheckout={openCheckout} />
      </main>

      <Footer />

      {/* interaktif: keranjang, checkout, auth */}
      <CartDrawer onCheckout={openCheckout} />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onRequireAuth={() => setAuthOpen(true)}
      />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
