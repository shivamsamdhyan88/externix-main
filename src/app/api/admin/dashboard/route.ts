import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const lastWeekStart = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const [
    appsTotal, appsNew, appsThisWeek, appsLastWeek, appsShortlisted, appsToday,
    consultsTotal, consultsPending, consultsThisWeek, consultsLastWeek, consultsCompleted, consultsToday,
    contactsTotal, contactsNew, contactsThisWeek, contactsLastWeek, contactsToday,
    recentApplications, recentConsultations, recentContacts, recentLogs,
    allApps, allConsults, allContacts,
  ] = await Promise.all([
    prisma.application.count(),
    prisma.application.count({ where: { status: "new" } }),
    prisma.application.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.application.count({ where: { createdAt: { gte: lastWeekStart, lt: weekAgo } } }),
    prisma.application.count({ where: { status: "shortlisted" } }),
    prisma.application.count({ where: { createdAt: { gte: today } } }),
    prisma.consultation.count(),
    prisma.consultation.count({ where: { status: "pending" } }),
    prisma.consultation.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.consultation.count({ where: { createdAt: { gte: lastWeekStart, lt: weekAgo } } }),
    prisma.consultation.count({ where: { status: "completed" } }),
    prisma.consultation.count({ where: { createdAt: { gte: today } } }),
    prisma.contact.count(),
    prisma.contact.count({ where: { status: "new" } }),
    prisma.contact.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.contact.count({ where: { createdAt: { gte: lastWeekStart, lt: weekAgo } } }),
    prisma.contact.count({ where: { createdAt: { gte: today } } }),
    prisma.application.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.consultation.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.contact.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.activityLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.application.findMany({ select: { status: true, createdAt: true, jobTitle: true } }),
    prisma.consultation.findMany({ select: { status: true, createdAt: true, service: true } }),
    prisma.contact.findMany({ select: { status: true, createdAt: true } }),
  ]);

  // Build chart data: applications per day (last 7 days)
  const dailyData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayEnd = new Date(dayStart.getTime() + 86400000);
    const label = dayStart.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    dailyData.push({
      date: label,
      applications: allApps.filter((a) => new Date(a.createdAt) >= dayStart && new Date(a.createdAt) < dayEnd).length,
      consultations: allConsults.filter((c) => new Date(c.createdAt) >= dayStart && new Date(c.createdAt) < dayEnd).length,
      contacts: allContacts.filter((c) => new Date(c.createdAt) >= dayStart && new Date(c.createdAt) < dayEnd).length,
    });
  }

  // Status distribution for pie chart
  const appStatusData = ["new", "reviewing", "shortlisted", "interview", "rejected", "hired"].map((s) => ({
    name: s.charAt(0).toUpperCase() + s.slice(1),
    value: allApps.filter((a) => a.status === s).length,
  })).filter((d) => d.value > 0);

  // Service distribution for bar chart
  const serviceMap: Record<string, number> = {};
  allConsults.forEach((c) => {
    const svc = c.service || "Not specified";
    serviceMap[svc] = (serviceMap[svc] || 0) + 1;
  });
  const serviceData = Object.entries(serviceMap).map(([name, value]) => ({ name, value }));

  return NextResponse.json({
    applications: {
      total: appsTotal, new: appsNew, thisWeek: appsThisWeek, lastWeek: appsLastWeek,
      shortlisted: appsShortlisted, today: appsToday,
    },
    consultations: {
      total: consultsTotal, pending: consultsPending, thisWeek: consultsThisWeek,
      lastWeek: consultsLastWeek, completed: consultsCompleted, today: consultsToday,
    },
    contacts: {
      total: contactsTotal, new: contactsNew, thisWeek: contactsThisWeek,
      lastWeek: contactsLastWeek, today: contactsToday,
    },
    charts: { dailyData, appStatusData, serviceData },
    recentApplications, recentConsultations, recentContacts, recentLogs,
  });
}
