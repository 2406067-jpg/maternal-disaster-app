import { destroySession, extractToken } from "@/lib/store";


export async function POST(request: Request) {
  destroySession(extractToken(request));
  return Response.json({ ok: true });
}
