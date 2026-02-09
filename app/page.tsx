"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const year = useMemo(() => new Date().getFullYear(), []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error();

      setStatus("success");
      setMsg("Έγινε εγγραφή ✅");
      setEmail("");
    } catch {
      setStatus("error");
      setMsg("Κάτι πήγε λάθος ❌");
    }
  }

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">

      {/* PATTERN BACKGROUND */}
      <div
        className="absolute inset-0 opacity-[0.19]"
        style={{
          backgroundImage: "url('/bg-pattern.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "300px",
        }}
      />

      {/* Soft Lights */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-[-220px] right-[-220px] h-[520px] w-[520px] rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* CONTENT */}
      <div className="relative mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl">

            <div className="flex flex-col items-center gap-4">

              {/* Logo */}
              <Image
                src="/logo.png"
                alt="yemosa"
                width={360}
                height={200}
                className="mx-auto"
                priority
              />

              {/* Title */}
              <div className="text-center">
                <h1 className="text-4xl font-semibold tracking-tight">
                  yemosa.clb
                </h1>
                <p className="mt-2 text-white/70">
                  Μπες στη λίστα για drops, restocks & exclusive offers.
                </p>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="mt-2 w-full">
                <div className="flex w-full flex-col gap-3 sm:flex-row">

                  <input
                    type="email"
                    placeholder="Το email σου"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full flex-1 rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-white/30"
                    required
                  />

                  <button
                    type="submit"
                    className="rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:bg-white/90"
                  >
                    Register
                  </button>

                </div>

                {msg && (
                  <p className="mt-3 text-sm text-white/70">
                    {msg}
                  </p>
                )}

              </form>

              {/* Footer */}
              <div className="mt-2 text-xs text-white/40">
                © {year} yemosa.clb
              </div>

            </div>

          </div>

        </div>
      </div>

    </main>
  );
}
