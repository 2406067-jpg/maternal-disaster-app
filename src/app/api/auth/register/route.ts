import { createUser } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body ?? {};

    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
      return Response.json({ error: "Data tidak valid." }, { status: 400 });
    }

    const result = await createUser(name, email, password);
    if ("error" in result) {
      return Response.json({ error: result.error }, { status: 400 });
    }

    return Response.json({ user: result.user, token: result.token }, { status: 201 });
  } catch {
    return Response.json({ error: "Permintaan tidak dapat diproses." }, { status: 400 });
  }
}
