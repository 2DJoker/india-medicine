import { promises as fs } from "node:fs";
import path from "node:path";

export type Message = {
  id: string;
  conversationId: string;
  role: "user" | "admin";
  author: string;
  text: string;
  createdAt: string;
};

export type ConversationSummary = {
  id: string;
  participant: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadForAdmin: number;
};

const dataPath = path.join(process.cwd(), "data", "chat-messages.json");

async function ensureStore(): Promise<void> {
  try {
    await fs.access(dataPath);
  } catch {
    await fs.mkdir(path.dirname(dataPath), { recursive: true });
    await fs.writeFile(dataPath, JSON.stringify({ messages: [] }, null, 2), "utf8");
  }
}

async function readStore(): Promise<{ messages: Message[] }> {
  await ensureStore();
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw) as { messages: Message[] };
}

async function writeStore(payload: { messages: Message[] }): Promise<void> {
  await fs.writeFile(dataPath, JSON.stringify(payload, null, 2), "utf8");
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  const store = await readStore();
  return store.messages.filter((item) => item.conversationId === conversationId);
}

export async function addMessage(input: {
  conversationId: string;
  role: "user" | "admin";
  author: string;
  text: string;
}): Promise<Message> {
  const store = await readStore();
  const message: Message = {
    id: crypto.randomUUID(),
    conversationId: input.conversationId,
    role: input.role,
    author: input.author,
    text: input.text,
    createdAt: new Date().toISOString()
  };

  store.messages.push(message);
  await writeStore(store);

  return message;
}

export async function getConversations(): Promise<ConversationSummary[]> {
  const store = await readStore();
  const grouped = new Map<string, Message[]>();

  for (const message of store.messages) {
    const list = grouped.get(message.conversationId) ?? [];
    list.push(message);
    grouped.set(message.conversationId, list);
  }

  return Array.from(grouped.entries())
    .map(([conversationId, messages]) => {
      const sorted = [...messages].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      );
      const userFirst = sorted.find((msg) => msg.role === "user");
      const last = sorted[sorted.length - 1];
      const unread = sorted.filter((msg) => msg.role === "user").length;

      return {
        id: conversationId,
        participant: userFirst?.author || "Guest",
        lastMessage: last?.text || "",
        lastMessageAt: last?.createdAt || new Date(0).toISOString(),
        unreadForAdmin: unread
      };
    })
    .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));
}
