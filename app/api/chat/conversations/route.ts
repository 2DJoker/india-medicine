import { NextRequest, NextResponse } from "next/server";
import { getConversations } from "@/lib/chat-store";

const adminKey = process.env.ADMIN_CHAT_KEY || "brics-admin-2026";

export async function GET(request: NextRequest) {
  const provided = request.headers.get("x-admin-key");
  if (provided !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conversations = await getConversations();
  return NextResponse.json({ conversations });
}
