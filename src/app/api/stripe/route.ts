import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(request: NextRequest) {
  try {
    const { priceId, userId, type } = await request.json();

    if (!stripe) {
      return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
    }

    if (type === "membership") {
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        payment_method_types: ["card"],
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/account?success=true`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/membership?cancelled=true`,
        metadata: { userId },
      });
      return NextResponse.json({ url: session.url });
    }

    if (type === "gift_card") {
      const { amount, recipientEmail } = await request.json();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "uah",
              product_data: { name: "Geloof Gift Certificate" },
              unit_amount: amount * 100,
            },
            quantity: 1,
          },
        ],
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/account?gift=true`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/membership?cancelled=true`,
        metadata: { recipientEmail, type: "gift_card" },
      });
      return NextResponse.json({ url: session.url });
    }

    return NextResponse.json({ error: "Invalid payment type" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Payment session failed" }, { status: 500 });
  }
}
