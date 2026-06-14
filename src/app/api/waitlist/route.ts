import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { cancelledAppointmentId, masterId, date, time } = await request.json();

    // Production: query waitlist for interested clients
    const waitlistClients = [
      { userId: "user-1", email: "client1@email.com", telegramChatId: "123" },
      { userId: "user-2", email: "client2@email.com", telegramChatId: "456" },
    ];

    const notifications = waitlistClients.map(async (client) => {
      const message = `🎉 Great news! A slot just opened at Geloof on ${date} at ${time}. Book now before it's gone!`;

      if (process.env.TELEGRAM_BOT_TOKEN && client.telegramChatId) {
        await fetch(
          `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: client.telegramChatId,
              text: message,
            }),
          }
        );
      }

      return { userId: client.userId, notified: true };
    });

    const results = await Promise.all(notifications);

    return NextResponse.json({
      success: true,
      notified: results.length,
      cancelledAppointmentId,
    });
  } catch {
    return NextResponse.json({ error: "Waitlist notification failed" }, { status: 500 });
  }
}
