"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Conversation = {
  id: string;
  participant: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadForAdmin: number;
};

type Message = {
  id: string;
  role: "user" | "admin";
  author: string;
  text: string;
  createdAt: string;
};

export function AdminChat() {
  const [key, setKey] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [reply, setReply] = useState("");

  async function loadConversations(): Promise<void> {
    const res = await fetch("/api/chat/conversations", {
      headers: { "x-admin-key": key }
    });

    if (!res.ok) {
      setAuthorized(false);
      return;
    }

    setAuthorized(true);
    const data = (await res.json()) as { conversations: Conversation[] };
    setConversations(data.conversations);

    if (!selectedId && data.conversations[0]) {
      setSelectedId(data.conversations[0].id);
    }
  }

  async function loadMessages(conversationId: string): Promise<void> {
    const res = await fetch(`/api/chat?conversationId=${conversationId}`, {
      headers: { "x-admin-key": key }
    });
    if (!res.ok) return;
    const data = (await res.json()) as { messages: Message[] };
    setMessages(data.messages);
  }

  useEffect(() => {
    if (!authorized || !key) return;

    void loadConversations();
    const timer = setInterval(() => {
      void loadConversations();
    }, 5000);

    return () => clearInterval(timer);
  }, [authorized, key]);

  useEffect(() => {
    if (!selectedId || !authorized || !key) return;

    void loadMessages(selectedId);
    const timer = setInterval(() => {
      void loadMessages(selectedId);
    }, 3000);

    return () => clearInterval(timer);
  }, [selectedId, authorized, key]);

  const selected = useMemo(
    () => conversations.find((item) => item.id === selectedId),
    [conversations, selectedId]
  );

  async function submitKey(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    await loadConversations();
  }

  async function sendReply(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!reply.trim() || !selectedId) return;

    await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": key
      },
      body: JSON.stringify({
        conversationId: selectedId,
        role: "admin",
        author: "Forum Admin",
        text: reply.trim()
      })
    });

    setReply("");
    await loadMessages(selectedId);
  }

  return (
    <section className="admin-wrap">
      <h1>Admin Support Console</h1>
      <p>Use your admin key to review visitor conversations and reply in real time.</p>

      {!authorized ? (
        <form className="admin-key-form" onSubmit={submitKey}>
          <input
            type="password"
            placeholder="Enter admin key"
            value={key}
            onChange={(event) => setKey(event.target.value)}
            required
          />
          <button type="submit">Open Console</button>
        </form>
      ) : null}

      {authorized ? (
        <div className="admin-grid">
          <aside>
            <h2>Conversations</h2>
            {conversations.length === 0 ? (
              <p>No active requests yet.</p>
            ) : (
              <ul>
                {conversations.map((item) => (
                  <li key={item.id}>
                    <button
                      className={selectedId === item.id ? "active" : ""}
                      onClick={() => setSelectedId(item.id)}
                    >
                      <strong>{item.participant}</strong>
                      <span>{item.lastMessage}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </aside>

          <main>
            <h2>{selected ? `Chat with ${selected.participant}` : "Select conversation"}</h2>
            <div className="admin-messages">
              {messages.map((msg) => (
                <article key={msg.id} className={`admin-msg ${msg.role}`}>
                  <strong>{msg.author}</strong>
                  <p>{msg.text}</p>
                </article>
              ))}
            </div>

            <form onSubmit={sendReply} className="admin-reply">
              <textarea
                rows={3}
                placeholder="Type admin reply"
                value={reply}
                onChange={(event) => setReply(event.target.value)}
              />
              <button type="submit" disabled={!selectedId || !reply.trim()}>
                Send reply
              </button>
            </form>
          </main>
        </div>
      ) : null}
    </section>
  );
}
