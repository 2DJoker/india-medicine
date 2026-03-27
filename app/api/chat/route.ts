import { NextRequest, NextResponse } from "next/server";
import { addMessage, getMessages } from "@/lib/chat-store";

const adminKey = process.env.ADMIN_CHAT_KEY || "brics-admin-2026";

function isAdminAuthorized(request: NextRequest): boolean {
  const provided = request.headers.get("x-admin-key");
  return provided === adminKey;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const conversationId = searchParams.get("conversationId");

  if (!conversationId) {
    return NextResponse.json(
      { error: "conversationId is required" },
      { status: 400 }
    );
  }

  const messages = await getMessages(conversationId);
  return NextResponse.json({ messages });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    conversationId?: string;
    role?: "user" | "admin";
    author?: string;
    text?: string;
  };

  if (!body.conversationId || !body.role || !body.author || !body.text) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (body.role === "admin" && !isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const message = await addMessage({
    conversationId: body.conversationId,
    role: body.role,
    author: body.author,
    text: body.text.slice(0, 500)
  });

  return NextResponse.json({ message }, { status: 201 });
}
