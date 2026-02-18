import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, logActivity } from "@/lib/auth";

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};
  if (search) where.OR = [{ title: { contains: search, mode: "insensitive" } }, { slug: { contains: search, mode: "insensitive" } }];

  const [data, total] = await Promise.all([
    prisma.page.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.page.count({ where }),
  ]);
  return NextResponse.json({ data, total, page, limit });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    if (!body.title) return NextResponse.json({ error: "Title required" }, { status: 400 });

    let slug = body.slug || slugify(body.title);
    const existing = await prisma.page.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    const pg = await prisma.page.create({
      data: {
        title: body.title, slug, content: body.content || "",
        metaTitle: body.metaTitle || "", metaDesc: body.metaDesc || "",
        metaKeywords: body.metaKeywords || "", status: body.status || "draft",
      },
    });
    await logActivity(session.email, "create", "page", pg.id, `Created page: ${pg.title}`);
    return NextResponse.json(pg);
  } catch {
    return NextResponse.json({ error: "Failed to create page" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    if (!body.id) return NextResponse.json({ error: "ID required" }, { status: 400 });
    const { id, ...updates } = body;
    const pg = await prisma.page.update({ where: { id }, data: updates });
    await logActivity(session.email, "update", "page", id, `Updated page: ${pg.title}`);
    return NextResponse.json(pg);
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await request.json();
    await prisma.page.delete({ where: { id } });
    await logActivity(session.email, "delete", "page", id, "Deleted page");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
