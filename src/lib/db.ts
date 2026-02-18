import { prisma } from "./prisma";
import type {
  Application as PrismaApplication,
  Consultation as PrismaConsultation,
  Contact as PrismaContact,
} from "@prisma/client";

export type Application = PrismaApplication;
export type Consultation = PrismaConsultation;
export type Contact = PrismaContact;

// ─── Applications ───────────────────────────────────────────

export async function getApplications(): Promise<Application[]> {
  return prisma.application.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getApplicationById(id: string): Promise<Application | null> {
  return prisma.application.findUnique({ where: { id } });
}

export async function createApplication(
  data: Omit<Application, "id" | "status" | "notes" | "createdAt" | "updatedAt">
): Promise<Application> {
  return prisma.application.create({
    data: { ...data, status: "new", notes: "" },
  });
}

export async function updateApplication(
  id: string,
  updates: Partial<Pick<Application, "status" | "notes">>
): Promise<Application | null> {
  try {
    return await prisma.application.update({ where: { id }, data: updates });
  } catch {
    return null;
  }
}

export async function deleteApplication(id: string): Promise<boolean> {
  try {
    await prisma.application.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

// ─── Consultations ──────────────────────────────────────────

export async function getConsultations(): Promise<Consultation[]> {
  return prisma.consultation.findMany({ orderBy: { createdAt: "desc" } });
}

export async function createConsultation(
  data: Omit<Consultation, "id" | "status" | "notes" | "createdAt" | "updatedAt">
): Promise<Consultation> {
  return prisma.consultation.create({
    data: { ...data, status: "pending", notes: "" },
  });
}

export async function updateConsultation(
  id: string,
  updates: Partial<Pick<Consultation, "status" | "notes">>
): Promise<Consultation | null> {
  try {
    return await prisma.consultation.update({ where: { id }, data: updates });
  } catch {
    return null;
  }
}

export async function deleteConsultation(id: string): Promise<boolean> {
  try {
    await prisma.consultation.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

// ─── Contacts ───────────────────────────────────────────────

export async function getContacts(): Promise<Contact[]> {
  return prisma.contact.findMany({ orderBy: { createdAt: "desc" } });
}

export async function createContact(
  data: Omit<Contact, "id" | "status" | "notes" | "createdAt" | "updatedAt">
): Promise<Contact> {
  return prisma.contact.create({
    data: { ...data, status: "new", notes: "" },
  });
}

export async function updateContact(
  id: string,
  updates: Partial<Pick<Contact, "status" | "notes">>
): Promise<Contact | null> {
  try {
    return await prisma.contact.update({ where: { id }, data: updates });
  } catch {
    return null;
  }
}

export async function deleteContact(id: string): Promise<boolean> {
  try {
    await prisma.contact.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

// ─── Dashboard Stats ────────────────────────────────────────

export async function getDashboardStats() {
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [
    appsTotal, appsNew, appsThisWeek, appsShortlisted,
    consultsTotal, consultsPending, consultsThisWeek, consultsCompleted,
    contactsTotal, contactsNew, contactsThisWeek,
    recentApplications, recentConsultations, recentContacts,
  ] = await Promise.all([
    prisma.application.count(),
    prisma.application.count({ where: { status: "new" } }),
    prisma.application.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.application.count({ where: { status: "shortlisted" } }),
    prisma.consultation.count(),
    prisma.consultation.count({ where: { status: "pending" } }),
    prisma.consultation.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.consultation.count({ where: { status: "completed" } }),
    prisma.contact.count(),
    prisma.contact.count({ where: { status: "new" } }),
    prisma.contact.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.application.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.consultation.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.contact.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return {
    applications: { total: appsTotal, new: appsNew, thisWeek: appsThisWeek, shortlisted: appsShortlisted },
    consultations: { total: consultsTotal, pending: consultsPending, thisWeek: consultsThisWeek, completed: consultsCompleted },
    contacts: { total: contactsTotal, new: contactsNew, thisWeek: contactsThisWeek },
    recentApplications,
    recentConsultations,
    recentContacts,
  };
}
