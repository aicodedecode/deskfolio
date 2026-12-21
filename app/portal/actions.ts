"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export async function createPortalTicket(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  if (!email || !title || !body) redirect("/portal?error=1");
  const requesterName = String(formData.get("name") || "").trim() || email;
  const t = await prisma.ticket.create({
    data: { title, body, requesterName, requesterEmail: email, priority: "normal", status: "open", tags: "" },
  });
  const params = new URLSearchParams({ id: String(t.id), email });
  redirect(`/portal/thanks?${params.toString()}`);
}

export async function addCustomerReply(formData: FormData) {
  const ticketId = Number(formData.get("ticketId"));
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const body = String(formData.get("body") || "").trim();
  if (!Number.isInteger(ticketId) || !email || !body) redirect("/portal");
  const t = await prisma.ticket.findUnique({ where: { id: ticketId } });
  if (!t || t.requesterEmail.toLowerCase() !== email) redirect("/portal");
  await prisma.message.create({ data: { ticketId, author: "customer", body } });
  const params = new URLSearchParams({ email });
  redirect(`/portal/t/${ticketId}?${params.toString()}`);
}
