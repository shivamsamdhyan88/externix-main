import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, logActivity } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    if (!data.name || !data.email || !data.message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 });
    }
    const contact = await prisma.contact.create({
      data: { name: data.name, email: data.email, phone: data.phone || "", company: data.company || "", message: data.message, status: "new", notes: "" },
    });
    return NextResponse.json({ success: true, id: contact.id });
  } catch {
    return NextResponse.json({ error: "Failed to submit message" }, { status: 500 });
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
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { message: { contains: search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.contact.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.contact.count({ where }),
  ]);

  return NextResponse.json({ data, total, page, limit });
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    if (body.ids && Array.isArray(body.ids)) {
      await prisma.contact.updateMany({ where: { id: { in: body.ids } }, data: { status: body.status } });
      await logActivity(session.email, "bulk_status_change", "contact", "", `Bulk changed ${body.ids.length} to ${body.status}`);
      return NextResponse.json({ success: true, count: body.ids.length });
    }
    const { id, status, notes } = body;
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });
    const updates: Record<string, string> = {};
    if (status !== undefined) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    const updated = await prisma.contact.update({ where: { id }, data: updates });
    await logActivity(session.email, "status_change", "contact", id, `Changed to ${status || "updated"}`);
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
      await prisma.contact.deleteMany({ where: { id: { in: body.ids } } });
      await logActivity(session.email, "bulk_delete", "contact", "", `Deleted ${body.ids.length}`);
      return NextResponse.json({ success: true, count: body.ids.length });
    }
    await prisma.contact.delete({ where: { id: body.id } });
    await logActivity(session.email, "delete", "contact", body.id, "Deleted");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
