import { destroySession, extractToken } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  destroySession(extractToken(request));
  return Response.json({ ok: true });
}
