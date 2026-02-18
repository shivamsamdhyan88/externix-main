import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, logActivity } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const required = ["fullName", "email", "phone", "date", "timeSlot", "mode"];
    for (const field of required) {
      if (!data[field]) return NextResponse.json({ error: `${field} is required` }, { status: 400 });
    }
    const consultation = await prisma.consultation.create({
      data: {
        fullName: data.fullName, email: data.email, phone: data.phone,
        company: data.company || "", date: data.date, timeSlot: data.timeSlot,
        mode: data.mode, service: data.service || "", message: data.message || "",
        status: "pending", notes: "",
      },
    });
    return NextResponse.json({ success: true, id: consultation.id });
  } catch {
    return NextResponse.json({ error: "Failed to book consultation" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status") || "";
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { company: { contains: search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.consultation.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.consultation.count({ where }),
  ]);

  return NextResponse.json({ data, total, page, limit });
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    if (body.ids && Array.isArray(body.ids)) {
      await prisma.consultation.updateMany({ where: { id: { in: body.ids } }, data: { status: body.status } });
      await logActivity(session.email, "bulk_status_change", "consultation", body.ids.join(","), `Bulk changed ${body.ids.length} to ${body.status}`);
      return NextResponse.json({ success: true, count: body.ids.length });
    }
    const { id, status, notes } = body;
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });
    const updates: Record<string, string> = {};
    if (status !== undefined) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    const updated = await prisma.consultation.update({ where: { id }, data: updates });
    await logActivity(session.email, "status_change", "consultation", id, `Changed to ${status || "updated"}`);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    if (body.ids && Array.isArray(body.ids)) {
      await prisma.consultation.deleteMany({ where: { id: { in: body.ids } } });
      await logActivity(session.email, "bulk_delete", "consultation", "", `Deleted ${body.ids.length}`);
      return NextResponse.json({ success: true, count: body.ids.length });
    }
    await prisma.consultation.delete({ where: { id: body.id } });
    await logActivity(session.email, "delete", "consultation", body.id, "Deleted");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
