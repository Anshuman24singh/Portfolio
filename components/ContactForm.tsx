"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle"|"sending"|"ok"|"error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("ok");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          required
          placeholder="Your name"
          value={form.name}
          onChange={(e)=>setForm({...form, name: e.target.value})}
          className="rounded-xl border border-border/60 bg-background/70 px-3 py-2 outline-none"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e)=>setForm({...form, email: e.target.value})}
          className="rounded-xl border border-border/60 bg-background/70 px-3 py-2 outline-none"
        />
      </div>
      <textarea
        required
        placeholder="Message"
        rows={5}
        value={form.message}
        onChange={(e)=>setForm({...form, message: e.target.value})}
        className="w-full rounded-xl border border-border/60 bg-background/70 px-3 py-2 outline-none"
      />
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status==="sending"}
          className="rounded-xl border border-border/60 px-4 py-2 font-medium hover:bg-foreground/5 disabled:opacity-60"
        >
          {status==="sending" ? "Sending..." : "Send message"}
        </button>
        {status==="ok" && <span className="text-sm text-green-500">Sent! I’ll get back to you soon.</span>}
        {status==="error" && <span className="text-sm text-red-500">Failed. Try again.</span>}
      </div>
    </form>
  );
}
