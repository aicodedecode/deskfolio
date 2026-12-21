import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { cap, fmtDate } from "@/lib/format";
import TopBar from "@/components/TopBar";

export default async function TicketPage({ params }: { params: { id: string } }) {
  if (!(await isAdmin())) redirect("/login");
  const id = Number(params.id);
  if (!Number.isInteger(id)) notFound();
  const t = await prisma.ticket.findUnique({ where: { id } });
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
            <span className="muted small">Priority</span>
            <span><span className={`badge p-${t.priority}`}>{cap(t.priority)}</span></span>
            <span className="muted small">Tags</span>
            <span>{t.tags ? t.tags.split(",").map((x) => x.trim()).join(" · ") : "—"}</span>
            <span className="muted small">Created</span>
            <span>{fmtDate(t.createdAt)}</span>
            <span className="muted small">Updated</span>
            <span>{fmtDate(t.updatedAt)}</span>
          </div>
          <div className="body-block">{t.body || "No description."}</div>
        </div>
      </main>
    </>
  );
}
