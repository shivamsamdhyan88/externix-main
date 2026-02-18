import { NextRequest, NextResponse } from "next/server";
import {
  validateCredentials,
  generateSessionToken,
  getSessionCookieName,
  ensureDefaultAdmin,
  logActivity,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Ensure at least one admin exists
    await ensureDefaultAdmin();

    const admin = await validateCredentials(email, password);
    if (!admin) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const token = generateSessionToken(admin.email, admin.name, admin.role);

    // Log login activity
    await logActivity(admin.email, "login", "admin", "", `${admin.name} logged in`);

    const response = NextResponse.json({
      success: true,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });
    response.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 86400,
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
