import { extractToken, getUserByToken } from "@/lib/store";


export async function GET(request: Request) {
  const user = getUserByToken(extractToken(request));
  if (!user) {
    return Response.json({ error: "Tidak terautentikasi." }, { status: 401 });
  }
  return Response.json({ user });
}
