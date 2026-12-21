"use server";

import { redirect } from "next/navigation";
import { signIn } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const ok = await signIn(String(formData.get("password") || ""));
  if (!ok) redirect("/login?error=1");
  redirect("/tickets");
}
