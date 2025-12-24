"use client";

import { useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatWidget() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    const text = input.trim();
    if (!text) return;

    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.answer ?? "Okay!" },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Sorry, something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="chat" className="w-full">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Ask me anything</h2>

      <div className="mt-4 rounded-2xl border border-border/60 bg-background/60 p-4 sm:p-5 space-y-3">
        <div className="max-h-80 overflow-auto space-y-2 text-sm">
          {messages.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "user"
                  ? "bg-foreground/10 rounded-xl p-2"
                  : "bg-foreground/5 rounded-xl p-2"
              }
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="text-muted-foreground text-xs">Thinking…</div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="e.g. How did you build the ecommerce app?"
            className="min-w-0 flex-1 rounded-xl border border-border/60 bg-background/70 px-3 py-2 outline-none"
          />
          <button
            onClick={send}
            className="rounded-xl border border-border/60 px-4 py-2 font-medium hover:bg-foreground/5"
          >
            Send
          </button>
        </div>
      </div>
    </section>
  );
}
