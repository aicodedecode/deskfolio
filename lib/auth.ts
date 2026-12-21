import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE = "deskfolio_session";

function secret(): string {
  return process.env.AUTH_SECRET || "deskfolio-dev-secret";
}

export function makeToken(): string {
  return crypto.createHmac("sha256", secret()).update("admin").digest("hex");
}

function verifyToken(token: string | undefined): boolean {
  return Boolean(token) && token === makeToken();
}

export async function isAdmin(): Promise<boolean> {
  const store = cookies();
  return verifyToken(store.get(COOKIE)?.value);
}

export async function signIn(password: string): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD || "deskfolio";
  if (!password || password !== expected) return false;
  cookies().set(COOKIE, makeToken(), {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
  return true;
}

export async function signOut(): Promise<void> {
  cookies().delete(COOKIE);
}
