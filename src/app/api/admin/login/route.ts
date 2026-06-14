import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_VALUE, getAdminPassword } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (password !== getAdminPassword()) {
      return NextResponse.json({ error: "Невірний пароль" }, { status: 401 });
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_COOKIE, SESSION_VALUE, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Помилка входу" }, { status: 500 });
  }
}
