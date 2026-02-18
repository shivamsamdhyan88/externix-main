import { NextResponse } from "next/server";
import { ensureDefaultAdmin } from "@/lib/auth";

export async function POST() {
  try {
    await ensureDefaultAdmin();
    return NextResponse.json({ success: true, message: "Default admin seeded" });
  } catch {
    return NextResponse.json({ error: "Failed to seed" }, { status: 500 });
  }
}
