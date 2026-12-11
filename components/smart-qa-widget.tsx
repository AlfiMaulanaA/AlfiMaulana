"use client";

import { useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QA_CHIPS, answerAlfiQuestion, type Lang } from "@/lib/portfolio-addons";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
}

export function SmartQaWidget({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [seq, setSeq] = useState(2);
  const [messages, setMessages] = useState<Message[]>([]);

  const greetingText =
    lang === "en"
      ? "Hi! Ask anything about Alfi's IoT, Data Center, Networking, or Freelance services."
      : "Halo! Tanya apa saja seputar IoT, Data Center, Networking, atau jasa Freelance Alfi.";

  const ask = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    const reply = answerAlfiQuestion(q, lang);
    const id1 = seq;
    const id2 = seq + 1;
    setSeq((s) => s + 2);
    setMessages((prev) => [
      ...prev.slice(-14),
      { id: id1, role: "user", text: q },
      { id: id2, role: "bot", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open ? (
        <Button
          onClick={() => setOpen(true)}
          className="h-11 gap-2 rounded-full bg-zinc-950 px-4 text-white shadow-lg hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="text-xs font-medium sm:text-sm">
            {lang === "en" ? "Ask About Alfi" : "Tanya Tentang Alfi"}
          </span>
        </Button>
      ) : (
        <div className="flex h-[26rem] w-[92vw] max-w-sm flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <div>
              <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                {lang === "en" ? "Smart Q&A — Alfi Assistant" : "Tanya Jawab Pintar — Alfi"}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {lang === "en" ? "Instant local knowledge base" : "Basis pengetahuan lokal instan"}
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              aria-label="Close Q&A"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3 text-xs">
            <div className="mr-6 rounded-lg bg-zinc-100 p-2.5 leading-relaxed text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
              {greetingText}
            </div>
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-lg p-2.5 leading-relaxed ${
                  m.role === "user"
                    ? "ml-6 bg-zinc-900 text-white dark:bg-emerald-700"
                    : "mr-6 bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-zinc-200 px-3 py-2 dark:border-zinc-800">
            {QA_CHIPS[lang].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => ask(chip)}
                className="shrink-0 rounded-full border border-zinc-300 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-700 hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-white"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-zinc-200 p-2.5 dark:border-zinc-800"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "en" ? "Ask about skills, DCIM, freelance..." : "Tanya skill, DCIM, freelance..."
              }
              className="flex-1 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-950 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
            <Button type="submit" size="icon" className="h-8 w-8">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
