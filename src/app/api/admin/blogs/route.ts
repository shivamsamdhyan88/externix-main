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
  const status = url.searchParams.get("status") || "";
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (search) where.OR = [{ title: { contains: search, mode: "insensitive" } }];

  const [data, total] = await Promise.all([
    prisma.blog.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.blog.count({ where }),
  ]);
  return NextResponse.json({ data, total, page, limit });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    if (!body.title) return NextResponse.json({ error: "Title is required" }, { status: 400 });

    let slug = body.slug || slugify(body.title);
    const existing = await prisma.blog.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    const blog = await prisma.blog.create({
      data: {
        title: body.title, slug, excerpt: body.excerpt || "", content: body.content || "",
        featuredImage: body.featuredImage || "", metaTitle: body.metaTitle || "",
        metaDesc: body.metaDesc || "", metaKeywords: body.metaKeywords || "",
        author: body.author || session.name || "Admin", status: body.status || "draft",
      },
    });
    await logActivity(session.email, "create", "blog", blog.id, `Created blog: ${blog.title}`);
    return NextResponse.json(blog);
  } catch {
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    if (!body.id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const { id, ...updates } = body;
    const blog = await prisma.blog.update({ where: { id }, data: updates });
    await logActivity(session.email, "update", "blog", id, `Updated blog: ${blog.title}`);
    return NextResponse.json(blog);
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await request.json();
    await prisma.blog.delete({ where: { id } });
    await logActivity(session.email, "delete", "blog", id, "Deleted blog");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
