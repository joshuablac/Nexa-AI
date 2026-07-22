"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const SUGGESTIONS = [
  "What does Nexara actually do?",
  "How much does it cost?",
  "What are agents?",
  "Is my data secure?",
];

const WELCOME: Message = {
  role: "assistant",
  content:
    "Hey, I'm Nex — your AI guide. Ask me what Nexara does, how agents work, or how to get on the waitlist.",
};

function getSessionId() {
  if (typeof window === "undefined") return "server";
  let id = localStorage.getItem("nexara-session");
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("nexara-session", id);
  }
  return id;
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          sessionId: getSessionId(),
          history: next.slice(-6),
        }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "I glitched for a second. Mind trying that again?" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-[600] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="card-glass flex h-[480px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-bold text-black">
                N
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b0b14] bg-emerald-400" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Ask Nex</p>
                <p className="text-[11px] text-white/40">AI product guide · online</p>
              </div>
            </div>

            <div ref={scrollRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto rounded-br-sm bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white"
                      : "rounded-bl-sm bg-white/[0.06] text-white/85"
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {loading && (
                <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-white/[0.06] px-3.5 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:300ms]" />
                </div>
              )}
            </div>

            {messages.length < 3 && (
              <div className="flex flex-wrap gap-1.5 border-t border-white/5 px-4 py-2.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    data-cursor="hover"
                    onClick={() => send(s)}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60 transition-colors hover:border-violet-400/50 hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Nexara..."
                className="flex-1 rounded-full bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:ring-1 focus:ring-violet-400"
              />
              <button
                type="submit"
                data-cursor="hover"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 disabled:opacity-50"
                disabled={loading}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12L20 4L13 20L11 13L4 12Z" fill="currentColor" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        data-cursor="hover"
        onClick={() => setOpen((v) => !v)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_10px_40px_rgba(139,92,246,0.5)] transition-transform hover:scale-105"
        aria-label="Toggle AI assistant"
      >
        <span className="absolute inset-0 rounded-full border border-white/40 animate-pulse-ring" />
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 6L18 18M6 18L18 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L14.2 8.6L21 10.8L14.2 13L12 19.6L9.8 13L3 10.8L9.8 8.6L12 2Z"
              fill="white"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
