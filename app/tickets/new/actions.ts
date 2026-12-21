"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export async function createTicketAction(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const requesterEmail = String(formData.get("requesterEmail") || "").trim();
  if (!title || !requesterEmail) redirect("/tickets/new?error=1");
  const requesterName = String(formData.get("requesterName") || "").trim() || requesterEmail;
  await prisma.ticket.create({
    data: {
      title,
      body: String(formData.get("body") || "").trim(),
      requesterName,
      requesterEmail,
      priority: String(formData.get("priority") || "normal"),
      tags: String(formData.get("tags") || "").trim(),
    },
  });
  redirect("/tickets");
}
