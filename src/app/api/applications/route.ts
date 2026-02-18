import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, logActivity } from "@/lib/auth";

// Public: Submit a new application
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const required = ["jobSlug", "jobTitle", "fullName", "email", "phone"];
    for (const field of required) {
      if (!data[field]) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 });
      }
    }

    const application = await prisma.application.create({
      data: {
        jobSlug: data.jobSlug,
        jobTitle: data.jobTitle,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        experience: data.experience || "",
        currentLocation: data.currentLocation || "",
        linkedin: data.linkedin || "",
        coverLetter: data.coverLetter || "",
        resumeFileName: data.resumeFileName || "",
        status: "new",
        notes: "",
      },
    });

    return NextResponse.json({ success: true, id: application.id });
  } catch {
    return NextResponse.json({ error: "Failed to submit application" }, { status: 500 });
  }
}

// Admin: Get all applications (with pagination)
export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status") || "";
  const sortBy = url.searchParams.get("sortBy") || "createdAt";
  const sortOrder = url.searchParams.get("sortOrder") || "desc";
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { jobTitle: { contains: search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.application.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      skip,
      take: limit,
    }),
    prisma.application.count({ where }),
  ]);

  return NextResponse.json({ data, total, page, limit });
}

// Admin: Update application(s)
export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();

    // Bulk update
    if (body.ids && Array.isArray(body.ids)) {
      await prisma.application.updateMany({
        where: { id: { in: body.ids } },
        data: { status: body.status },
      });
      await logActivity(session.email, "bulk_status_change", "application", body.ids.join(","), `Bulk changed ${body.ids.length} to ${body.status}`);
      return NextResponse.json({ success: true, count: body.ids.length });
    }

    // Single update
    const { id, status, notes } = body;
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });

    const updates: Record<string, string> = {};
    if (status !== undefined) updates.status = status;
    if (notes !== undefined) updates.notes = notes;

    const updated = await prisma.application.update({ where: { id }, data: updates });
    await logActivity(session.email, "status_change", "application", id, `Changed to ${status || "updated notes"}`);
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

    // Bulk delete
    if (body.ids && Array.isArray(body.ids)) {
      await prisma.application.deleteMany({ where: { id: { in: body.ids } } });
      await logActivity(session.email, "bulk_delete", "application", body.ids.join(","), `Deleted ${body.ids.length} applications`);
      return NextResponse.json({ success: true, count: body.ids.length });
    }

    // Single delete
    await prisma.application.delete({ where: { id: body.id } });
    await logActivity(session.email, "delete", "application", body.id, "Deleted application");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
