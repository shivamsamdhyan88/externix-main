import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, logActivity } from "@/lib/auth";

const DEFAULT_CONTENT = [
  { key: "hero_title", section: "hero", label: "Hero Title", value: "World-Class BPO Solutions for Modern Businesses" },
  { key: "hero_subtitle", section: "hero", label: "Hero Subtitle", value: "Transform your operations with our comprehensive business process outsourcing services. We deliver excellence in customer service, data management, and process optimization." },
  { key: "hero_btn_primary", section: "hero", label: "Hero Primary Button", value: "Get Started" },
  { key: "hero_btn_secondary", section: "hero", label: "Hero Secondary Button", value: "Free Consultation" },
  { key: "about_title", section: "about", label: "About Title", value: "About Externix Informatics" },
  { key: "about_description", section: "about", label: "About Description", value: "Externix Informatics is a leading BPO company delivering world-class business process outsourcing solutions." },
  { key: "services_title", section: "services", label: "Services Title", value: "Comprehensive BPO Solutions" },
  { key: "services_subtitle", section: "services", label: "Services Subtitle", value: "We offer a complete suite of business process outsourcing services designed to optimize your operations and enhance customer experience." },
  { key: "contact_title", section: "contact", label: "Contact Title", value: "Let's Start a Conversation" },
  { key: "contact_subtitle", section: "contact", label: "Contact Subtitle", value: "Ready to transform your business operations? Get in touch with our team to discuss how we can help you achieve your goals." },
  { key: "footer_description", section: "footer", label: "Footer Description", value: "Empowering businesses with world-class BPO solutions. We deliver excellence in customer service, data management, and process optimization." },
  { key: "footer_cta_title", section: "footer", label: "Footer CTA Title", value: "Ready to Transform Your Business?" },
  { key: "footer_cta_subtitle", section: "footer", label: "Footer CTA Subtitle", value: "Get started today or book a free 15–30 minute consultation with our experts to explore tailored solutions for your business." },
];

async function seedDefaults() {
  const count = await prisma.siteContent.count();
  if (count === 0) {
    await prisma.siteContent.createMany({ data: DEFAULT_CONTENT });
  }
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await seedDefaults();
  const content = await prisma.siteContent.findMany({ orderBy: { section: "asc" } });
  return NextResponse.json(content);
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();

    // Bulk update: { items: [{ id, value }] }
    if (body.items && Array.isArray(body.items)) {
      for (const item of body.items) {
        await prisma.siteContent.update({
          where: { id: item.id },
          data: { value: item.value },
        });
      }
      await logActivity(session.email, "update", "site_content", "", `Updated ${body.items.length} content items`);
      return NextResponse.json({ success: true, count: body.items.length });
    }

    // Single update
    if (body.id && body.value !== undefined) {
      const updated = await prisma.siteContent.update({
        where: { id: body.id },
        data: { value: body.value },
      });
      await logActivity(session.email, "update", "site_content", body.id, `Updated ${updated.key}`);
      return NextResponse.json(updated);
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
