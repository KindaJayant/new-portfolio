"use client";
import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{type:"ok"|"err"; msg:string} | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = Object.fromEntries(formData) as any;

    // simple client validation
    if (!body.name || !body.email || !body.message || (body.message as string).length < 10) {
      setToast({ type: "err", msg: "Please fill all fields (message ≥ 10 chars)." });
      return;
    }

    setLoading(true);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setLoading(false);

    if (res.ok) {
      setToast({ type: "ok", msg: "Thanks! I’ll get back to you shortly." });
      form.reset();
    } else {
      setToast({ type: "err", msg: "Something went wrong. Try again." });
    }
  }

  return (
    <div className="rounded-2xl bg-card p-6 ring-1 ring-white/10 max-w-xl">
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Honeypot */}
        <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

        <div>
          <label className="block text-sm text-muted">Full Name</label>
          <input name="name" className="mt-1 w-full rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 outline-none focus:ring-peach/60" />
        </div>
        <div>
          <label className="block text-sm text-muted">Email</label>
          <input type="email" name="email" className="mt-1 w-full rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 outline-none focus:ring-peach/60" />
        </div>
        <div>
          <label className="block text-sm text-muted">Message</label>
          <textarea name="message" rows={5} className="mt-1 w-full rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 outline-none focus:ring-peach/60" />
        </div>
        <button disabled={loading}
          className="rounded-xl bg-accent px-5 py-2.5 text-white shadow-glow hover:bg-plum3 active:scale-95 transition disabled:opacity-60">
          {loading ? "Sending…" : "Send"}
        </button>
      </form>

      {/* tiny toast */}
      {toast && (
        <div className={`mt-4 rounded-xl px-3 py-2 text-sm ${toast.type==="ok"?"bg-green-500/20 text-green-200":"bg-red-500/20 text-red-200"}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
