import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { appointmentId, type, channel } = await request.json();

    const results: Record<string, boolean> = {};

    if (channel === "telegram" || channel === "all") {
      results.telegram = await sendTelegramReminder(appointmentId, type);
    }
    if (channel === "email" || channel === "all") {
      results.email = await sendEmailReminder(appointmentId, type);
    }
    if (channel === "sms" || channel === "all") {
      results.sms = await sendSMSReminder(appointmentId, type);
    }

    return NextResponse.json({ success: true, results });
  } catch {
    return NextResponse.json({ error: "Reminder failed" }, { status: 500 });
  }
}

async function sendTelegramReminder(appointmentId: string, type: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return false;

  const messages: Record<string, string> = {
    "24h": "⏰ Reminder: Your Geloof appointment is tomorrow! We can't wait to see you.",
    "2h": "💅 Your appointment at Geloof is in 2 hours. See you soon!",
    "thank_you": "✨ Thank you for visiting Geloof! We hope you love your nails.",
    "review": "⭐ How was your experience? Leave us a review: https://g.page/geloof-nails/review",
  };

  // Production: fetch user's telegram_chat_id from Supabase
  const chatId = "placeholder";
  const text = messages[type] || messages["24h"];

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    });
    return true;
  } catch {
    return false;
  }
}

async function sendEmailReminder(appointmentId: string, type: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  // Production: use Resend API to send templated emails
  return true;
}

async function sendSMSReminder(appointmentId: string, type: string): Promise<boolean> {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !token) return false;

  // Production: use Twilio API
  return true;
}
