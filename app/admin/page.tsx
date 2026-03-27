import Link from "next/link";
import { AdminChat } from "@/components/admin-chat";

export default function AdminPage() {
  return (
    <main className="admin-page">
      <p>
        <Link href="/">Back to forum website</Link>
      </p>
      <AdminChat />
    </main>
  );
}
