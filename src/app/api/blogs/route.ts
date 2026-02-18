import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Public: Get published blogs
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");

  if (slug) {
    const blog = await prisma.blog.findUnique({ where: { slug } });
    if (!blog || blog.status !== "published") {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(blog);
  }

  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "9");
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.blog.findMany({
      where: { status: "published" },
      orderBy: { createdAt: "desc" },
      skip, take: limit,
      select: { id: true, title: true, slug: true, excerpt: true, featuredImage: true, author: true, createdAt: true },
    }),
    prisma.blog.count({ where: { status: "published" } }),
  ]);

  return NextResponse.json({ data, total, page, limit });
}
