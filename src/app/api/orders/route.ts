import {
  createOrder,
  extractToken,
  getUserByToken,
  listOrdersForUser,
  type CreateOrderInput,
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const items = Array.isArray(body?.items) ? body.items : [];
    if (items.length === 0) {
      return Response.json({ error: "Keranjang kosong." }, { status: 400 });
    }

    const user = getUserByToken(extractToken(request));

    const input: CreateOrderInput = {
      userId: user?.id ?? null,
      customerName: String(body?.customerName ?? user?.name ?? "").trim() || "Tamu",
      customerEmail: String(body?.customerEmail ?? user?.email ?? "").trim(),
      shippingAddress: String(body?.shippingAddress ?? "").trim(),
      shippingOption: String(body?.shippingOption ?? "standard"),
      shippingCost: Number(body?.shippingCost ?? 0),
      paymentMethod: String(body?.paymentMethod ?? "qris"),
      items: items.map((it: Record<string, unknown>) => ({
        productId: String(it.productId ?? ""),
        name: String(it.name ?? ""),
        price: Number(it.price ?? 0),
        quantity: Number(it.quantity ?? 1),
        size: String(it.size ?? ""),
        image: String(it.image ?? ""),
      })),
      extras: {
        giftWrapping: Boolean(body?.extras?.giftWrapping),
        insurance: Boolean(body?.extras?.insurance),
        note: String(body?.extras?.note ?? ""),
      },
      subtotal: Number(body?.subtotal ?? 0),
      total: Number(body?.total ?? 0),
    };

    const order = createOrder(input);
    return Response.json({ order }, { status: 201 });
  } catch {
    return Response.json({ error: "Gagal membuat pesanan." }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const user = getUserByToken(extractToken(request));
  if (!user) {
    return Response.json({ error: "Tidak terautentikasi." }, { status: 401 });
  }
  return Response.json({ orders: listOrdersForUser(user.id) });
}
