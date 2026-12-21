"use server";

import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

async function guard() {
  if (!(await isAdmin())) redirect("/login");
}

export async function addAdminReply(formData: FormData) {
  await guard();
  const ticketId = Number(formData.get("ticketId"));
  const body = String(formData.get("body") || "").trim();
  if (!Number.isInteger(ticketId) || !body) redirect("/tickets");
  await prisma.message.create({ data: { ticketId, author: "admin", body } });
  redirect(`/tickets/${ticketId}`);
}

export async function updateTicket(formData: FormData) {
  await guard();
  const ticketId = Number(formData.get("ticketId"));
  if (!Number.isInteger(ticketId)) redirect("/tickets");
  await prisma.ticket.update({
    where: { id: ticketId },
    data: {
      status: String(formData.get("status") || "open"),
      priority: String(formData.get("priority") || "normal"),
      tags: String(formData.get("tags") || "").trim(),
    },
  });
  redirect(`/tickets/${ticketId}`);
}
