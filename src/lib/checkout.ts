/* ---------------------------- Checkout options ---------------------------- */

export type ShippingOption = {
  id: string;
  label: string;
  description: string;
  /** extra cost in IDR */
  cost: number;
  eta: string;
};

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: "standard",
    label: "Standard (JNE REG)",
    description: "3-5 hari kerja, gratis ongkir",
    cost: 0,
    eta: "3-5 hari",
  },
  {
    id: "express",
    label: "Express (J&T)",
    description: "1-2 hari kerja",
    cost: 25000,
    eta: "1-2 hari",
  },
  {
    id: "sameday",
    label: "Same-Day Dispatch",
    description: "Dikirim hari ini (order sebelum 14.00 WIB)",
    cost: 40000,
    eta: "Hari ini",
  },
];

export type PaymentMethod = {
  id: string;
  label: string;
  description: string;
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "qris", label: "QRIS", description: "Scan QR dari semua e-wallet & m-banking" },
  { id: "va", label: "Virtual Account", description: "BCA / Mandiri / BNI / BRI" },
  { id: "transfer", label: "Transfer Bank", description: "Transfer manual ke rekening VANDAL.WEAR" },
  { id: "cod", label: "COD", description: "Bayar di tempat (area terpilih)" },
];

/** Extra checkout options ("menu tambahan opsi" kalau mau checkout). */
export type CheckoutExtras = {
  giftWrapping: boolean;
  insurance: boolean;
  note: string;
};

export const GIFT_WRAPPING_COST = 15000;
export const INSURANCE_COST = 10000;

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
};

export type Order = {
  id: string;
  createdAt: string;
  status: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  shippingOption: string;
  shippingCost: number;
  paymentMethod: string;
  items: OrderItem[];
  extras: CheckoutExtras;
  subtotal: number;
  total: number;
};
