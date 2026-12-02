"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

import { Modal } from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/AuthProvider";

export interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  /** open on register tab */
  initialMode?: "login" | "register";
}

export function AuthModal({ open, onClose, initialMode = "login" }: AuthModalProps) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function reset() {
    setError(null);
    setName("");
    setEmail("");
    setPassword("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result =
      mode === "login"
        ? await login(email, password)
        : await register(name, email, password);

    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Terjadi kesalahan.");
      return;
    }

    reset();
    onClose();
  }

  const inputClass =
    "w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500";

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title={mode === "login" ? "Masuk" : "Daftar"}
      description={
        mode === "login"
          ? "Masuk untuk checkout & riwayat pesanan."
          : "Buat akun VANDAL.WEAR gratis."
      }
    >
      {/* tabs */}
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
        <button
          type="button"
          onClick={() => { setMode("login"); setError(null); }}
          className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
            mode === "login" ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
          }`}
        >
          Masuk
        </button>
        <button
          type="button"
          onClick={() => { setMode("register"); setError(null); }}
          className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
            mode === "register" ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
          }`}
        >
          Daftar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {mode === "register" && (
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Nama</label>
            <input
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama kamu"
              required
            />
          </div>
        )}
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-400">Email</label>
          <input
            type="email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="kamu@email.com"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-400">Password</label>
          <input
            type="password"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            minLength={4}
            required
          />
        </div>

        {error && (
          <p className="rounded-md border border-red-900/50 bg-red-950/40 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-full bg-white text-zinc-950 hover:bg-zinc-200">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {mode === "login" ? "Masuk" : "Buat Akun"}
        </Button>
      </form>
    </Modal>
  );
}
