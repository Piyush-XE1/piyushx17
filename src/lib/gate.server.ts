import { useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual } from "node:crypto";

export type GateSession = { unlocked?: boolean };

function sessionConfig() {
  const password = process.env.SESSION_SECRET;
  if (!password) throw new Error("SESSION_SECRET is not set");
  return {
    password,
    name: "portfolio-edit",
    maxAge: 60 * 60 * 24 * 30,
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "lax" as const,
      path: "/",
    },
  };
}

function digest(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

export function passwordMatches(input: string): boolean {
  const expected = process.env.SITE_EDIT_PASSWORD;
  if (!expected) throw new Error("SITE_EDIT_PASSWORD is not set");
  return timingSafeEqual(digest(input), digest(expected));
}

export async function getGateSession() {
  return useSession<GateSession>(sessionConfig());
}

export async function isUnlocked(): Promise<boolean> {
  try {
    const session = await getGateSession();
    return session.data.unlocked === true;
  } catch {
    return false;
  }
}

export async function requireUnlocked() {
  if (!(await isUnlocked())) {
    throw new Error("Edit mode is locked");
  }
}
