"use client";

import { useMemo, useState } from "react";

type Msg = { id: string; role: "user" | "assistant"; text: string };

export default function ChatPanel() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "m1",
      role: "assistant",
      text: "This is the chat pane. You can later connect it to your logic (AI, templates, saving, etc.)."
    }
  ]);
  const [input, setInput] = useState("");

  const title = useMemo(() => "Chat", []);

  function send() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);

    // Simple stub reply (replace with your real logic later)
    const assistantMsg: Msg = {
      id: crypto.randomUUID(),
      role: "assistant",
      text: "Got it. (Stub response)"
    };
    setMessages((m) => [...m, assistantMsg]);

    setInput("");
  }

  return (
    <div className="h-full flex flex-col">
      <header className="px-4 py-3 border-b border-neutral-200">
        <div className="font-semibold">{title}</div>
        <div className="text-xs text-neutral-500">Left pane: conversation</div>
      </header>

      <div className="flex-1 overflow-auto p-4 space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={[
              "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
              m.role === "user"
                ? "ml-auto bg-neutral-900 text-white"
                : "mr-auto bg-neutral-100 text-neutral-900 border border-neutral-200"
            ].join(" ")}
          >
            <div className="text-[11px] opacity-70 mb-1">
              {m.role === "user" ? "You" : "Assistant"}
            </div>
            {m.text}
          </div>
        ))}
      </div>

      <footer className="p-3 border-t border-neutral-200 bg-white">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder="Type a message…"
            className="flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-300"
          />
          <button
            onClick={send}
            className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm hover:bg-neutral-800"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}
