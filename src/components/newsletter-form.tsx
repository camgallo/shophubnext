"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({ source = "site" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message ?? "Não foi possível concluir o cadastro.");
        return;
      }
      setStatus("success");
      setMessage(data.message ?? "Cadastro confirmado. Bem-vindo à curadoria.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Falha de conexão. Tente novamente em instantes.");
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor={`newsletter-email-${source}`}>
          Seu melhor e-mail
        </label>
        <input
          id={`newsletter-email-${source}`}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="seu@email.com"
          autoComplete="email"
          className="h-12 w-full rounded-full border border-line bg-white px-5 text-[0.88rem] text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn btn-primary h-12 shrink-0 !px-6 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Enviando…" : "Receber curadoria"}
          {status !== "loading" && (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          )}
        </button>
      </form>
      <div aria-live="polite" className="min-h-5">
        {message && (
          <p
            className={`mt-2 text-[0.78rem] ${
              status === "success" ? "text-emerald-700" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
        {status === "idle" && (
          <p className="mt-2 text-[0.72rem] text-muted">
            Um e-mail por semana. Sem spam, sem achado duvidoso. Cancele quando quiser.
          </p>
        )}
      </div>
    </div>
  );
}
