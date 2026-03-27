"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Message = {
  id: string;
  role: "user" | "admin";
  author: string;
  text: string;
  createdAt: string;
};

function getStoredConversationId(): string {
  if (typeof window === "undefined") {
    return "";
  }

  const existing = window.localStorage.getItem("bricsConversationId");
  if (existing) {
    return existing;
  }

  const generated = crypto.randomUUID();
  window.localStorage.setItem("bricsConversationId", generated);
  return generated;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const id = getStoredConversationId();
    setConversationId(id);
    setName(window.localStorage.getItem("bricsVisitorName") || "");
  }, []);

  useEffect(() => {
    if (!conversationId || !open) return;

    let active = true;

    async function poll(): Promise<void> {
      const res = await fetch(`/api/chat?conversationId=${conversationId}`);
      const data = (await res.json()) as { messages: Message[] };
      if (active) {
        setMessages(data.messages);
      }
    }

    void poll();
    const timer = setInterval(() => {
      void poll();
    }, 4000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [conversationId, open]);

  const canSend = useMemo(
    () => name.trim().length > 1 && text.trim().length > 0 && conversationId,
    [name, text, conversationId]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!canSend) return;

    setLoading(true);
    window.localStorage.setItem("bricsVisitorName", name.trim());

    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        conversationId,
        role: "user",
        author: name.trim(),
        text: text.trim()
      })
    });

    setText("");
    setLoading(false);

    const res = await fetch(`/api/chat?conversationId=${conversationId}`);
    const data = (await res.json()) as { messages: Message[] };
    setMessages(data.messages);
  }

  return (
    <div className="chat-shell" aria-live="polite">
      {open ? (
        <section className="chat-window">
          <header className="chat-header">
            <div>
              <p>Support Desk</p>
              <span>BRICS Forum India 2026</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              x
            </button>
          </header>

          <div className="chat-body">
            {messages.length === 0 ? (
              <p className="chat-empty">
                Ask any question about registration, visa support, or venue logistics.
              </p>
            ) : (
              messages.map((msg) => (
                <article
                  key={msg.id}
                  className={`chat-msg ${msg.role === "admin" ? "admin" : "user"}`}
                >
                  <strong>{msg.author}</strong>
                  <p>{msg.text}</p>
                </article>
              ))
            )}
          </div>

          <form onSubmit={onSubmit} className="chat-form">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              minLength={2}
            />
            <textarea
              placeholder="Type your message"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={2}
              required
            />
            <button type="submit" disabled={!canSend || loading}>
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
        </section>
      ) : null}

      <button className="chat-fab" onClick={() => setOpen((prev) => !prev)}>
        Support Chat
      </button>
    </div>
  );
}
