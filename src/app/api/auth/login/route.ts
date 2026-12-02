import { verifyLogin } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
      return Response.json({ error: "Email dan password wajib diisi." }, { status: 400 });
    }

    const result = await verifyLogin(email, password);
    if ("error" in result) {
      return Response.json({ error: result.error }, { status: 401 });
    }

    return Response.json({ user: result.user, token: result.token });
  } catch {
    return Response.json({ error: "Permintaan tidak dapat diproses." }, { status: 400 });
  }
}
