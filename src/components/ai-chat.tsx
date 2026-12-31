"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { taka } from "@/components/dashboard/page-state";

type Msg = { role: "user" | "assistant"; content: string; packages?: any[] };
const SUGGESTIONS = ["80 guests, 40000 BDT wedding", "Corporate lunch for 40 guests under 500 per person", "How do payment and cancellation work?"];
const KEY = "cateraos-assistant-history";

export function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { const raw = sessionStorage.getItem(KEY); if (raw) setMessages(JSON.parse(raw)); } catch { /* ignore */ }
  }, []);
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(messages.slice(-20))); } catch { /* ignore */ } bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, open]);

  async function send(text?: string) {
    const content = (text || input).trim();
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next); setInput(""); setError(""); setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${base}/api/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: content, messages: next.slice(-10) }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Assistant is unavailable right now. Please try again.");
      setMessages([...next, { role: "assistant", content: String(data.reply || ""), packages: data.packages || [] }]);
    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
      setMessages([...next, { role: "assistant", content: "Sorry, I could not answer just now. Try asking with guests and budget, for example: “80 guests, 40000 BDT wedding”. " }]);
    } finally { setLoading(false); }
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(v => !v)} aria-label={open ? "Close CateraOS Assistant" : "Open CateraOS Assistant"} aria-expanded={open}
        className="fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xl hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50">
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}<span className="hidden sm:inline">CateraOS Assistant</span>
      </button>
      {open && (
        <section aria-label="CateraOS Assistant chat" className="fixed bottom-20 right-3 left-3 z-[80] mx-auto flex max-h-[70vh] w-auto max-w-md flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:left-auto sm:right-5 sm:w-[26rem]">
          <header className="border-b border-border px-4 py-3"><h2 className="font-heading text-lg font-semibold">CateraOS Assistant</h2><p className="text-xs text-muted-foreground">Real packages, real prices from CateraOS.</p></header>
          <div className="min-h-48 flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.length === 0 && <><p className="text-sm text-muted-foreground">Tell me your guests, budget and event type — for example “80 guests, 40000 BDT wedding”.</p><div className="flex flex-wrap gap-2">{SUGGESTIONS.map(s => <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">{s}</button>)}</div></>}
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-auto max-w-[85%] rounded-2xl bg-primary px-3 py-2 text-sm text-primary-foreground" : "mr-auto max-w-[90%] rounded-2xl bg-muted px-3 py-2 text-sm"}>
                <p className="whitespace-pre-wrap break-words">{m.content}</p>
                {m.packages?.length ? <div className="mt-2 space-y-1">{m.packages.map((p: any) => <Link key={p.id} href={`/services/${p.id}`} onClick={() => setOpen(false)} className="block rounded-lg bg-card px-3 py-2 text-xs font-medium shadow-sm hover:bg-background">{p.name} · {taka(p.pricePerPerson)}/person</Link>)}</div> : null}
              </div>
            ))}
            {loading && <p className="flex items-center gap-2 text-sm text-muted-foreground"><span className="flex gap-1" aria-hidden><span className="h-2 w-2 animate-bounce rounded-full bg-primary" /><span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:120ms]" /><span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:240ms]" /></span>Assistant is typing…</p>}
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <div ref={bottomRef} />
          </div>
          <form className="flex gap-2 border-t border-border p-3" onSubmit={e => { e.preventDefault(); send(); }}>
            <label className="sr-only" htmlFor="assistant-input">Ask the CateraOS Assistant</label>
            <Input id="assistant-input" value={input} onChange={e => setInput(e.target.value)} placeholder="80 guests, 40000 BDT…" autoComplete="off" />
            <Button type="submit" disabled={loading || !input.trim()} className="shrink-0 rounded-full" aria-label="Send message"><Send className="h-4 w-4" /></Button>
          </form>
        </section>
      )}
    </>
  );
}
