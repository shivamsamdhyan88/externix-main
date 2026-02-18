import { cookies } from "next/headers";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

const SESSION_SECRET = "externix-admin-secret-key-2024";
const COOKIE_NAME = "externix_admin_session";

function createToken(email: string, name: string, role: string): string {
  const payload = JSON.stringify({
    email,
    name,
    role,
    exp: Date.now() + 24 * 60 * 60 * 1000,
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

function verifyToken(
  token: string
): { email: string; name: string; role: string } | null {
  try {
    const [encoded, signature] = token.split(".");
    const expectedSig = crypto
      .createHmac("sha256", SESSION_SECRET)
      .update(encoded)
      .digest("base64url");
    if (signature !== expectedSig) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString());
    if (payload.exp < Date.now()) return null;
    return { email: payload.email, name: payload.name, role: payload.role };
  } catch {
    return null;
  }
}

export async function validateCredentials(
  email: string,
  password: string
): Promise<{ email: string; name: string; role: string } | null> {
  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin || !admin.isActive) return null;
  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) return null;
  return { email: admin.email, name: admin.name, role: admin.role };
}

export function generateSessionToken(
  email: string,
  name: string,
  role: string
): string {
  return createToken(email, name, role);
}

export async function getSession(): Promise<{
  email: string;
  name: string;
  role: string;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function getSessionCookieName(): string {
  return COOKIE_NAME;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

// Seed default admin if none exists
export async function ensureDefaultAdmin() {
  const count = await prisma.admin.count();
  if (count === 0) {
    const hashed = await hashPassword("admin123");
    await prisma.admin.create({
      data: {
        name: "Super Admin",
        email: "admin@externix.com",
        password: hashed,
        role: "super_admin",
      },
    });
  }
}

// Activity logging
export async function logActivity(
  adminEmail: string,
  action: string,
  entity: string,
  entityId: string = "",
  details: string = ""
) {
  await prisma.activityLog.create({
    data: { adminEmail, action, entity, entityId, details },
  });
}
