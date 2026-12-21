import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { cap, fmtDate } from "@/lib/format";
import TopBar from "@/components/TopBar";
import { addAdminReply, updateTicket } from "./actions";

const STATUSES = ["open", "pending", "resolved", "closed"];
const PRIORITIES = ["low", "normal", "high", "urgent"];

export default async function TicketPage({ params }: { params: { id: string } }) {
  if (!(await isAdmin())) redirect("/login");
  const id = Number(params.id);
  if (!Number.isInteger(id)) notFound();
  const t = await prisma.ticket.findUnique({
    where: { id },
    include: { messages: { orderBy: { createdAt: "asc" } } },
  });
  if (!t) notFound();

  return (
    <>
      <TopBar />
      <main className="container">
        <Link href="/tickets" className="muted small back">&larr; Back to inbox</Link>

        <div className="panel detail-card">
          <div className="detail-head">
            <h1>{t.title}</h1>
            <span className={`badge b-${t.status}`}>{cap(t.status)}</span>
          </div>
          <div className="detail-grid">
            <span className="muted small">Requester</span>
            <span>{t.requesterName} &lt;{t.requesterEmail}&gt;</span>
            <span className="muted small">Created</span>
            <span>{fmtDate(t.createdAt)}</span>
          </div>

          <form action={updateTicket}>
            <input type="hidden" name="ticketId" value={t.id} />
            <div className="controls">
              <div>
                <label htmlFor="status">Status</label>
                <select id="status" name="status" defaultValue={t.status}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{cap(s)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="priority">Priority</label>
                <select id="priority" name="priority" defaultValue={t.priority}>
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>{cap(p)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="tags">Tags</label>
                <input id="tags" name="tags" defaultValue={t.tags} placeholder="billing, bug" />
              </div>
            </div>
            <div className="mt12 right-actions">
              <button className="btn ghost sm" type="submit">Save changes</button>
            </div>
          </form>
        </div>

        <div className="panel detail-card">
          <p className="section-title">Conversation</p>
          <div className="thread">
            <div className="msg">
              <span className="who">{t.requesterName} · {fmtDate(t.createdAt)}</span>
              <div className="bubble">{t.body || "No description."}</div>
            </div>
            {t.messages.map((m) => (
              <div className={"msg" + (m.author === "admin" ? " admin" : "")} key={m.id}>
                <span className="who">{m.author === "admin" ? "Support" : t.requesterName} · {fmtDate(m.createdAt)}</span>
                <div className="bubble">{m.body}</div>
              </div>
            ))}
          </div>
          <form action={addAdminReply} className="reply-card">
            <input type="hidden" name="ticketId" value={t.id} />
            <label htmlFor="reply">Reply as support</label>
            <textarea id="reply" name="body" rows={4} placeholder="Write a reply to the customer..." required />
            <div className="mt12 right-actions">
              <button className="btn" type="submit">Send reply</button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
