import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { cap, fmtDate } from "@/lib/format";
import { addCustomerReply } from "../../actions";

function PortalHeader() {
  return (
    <header className="top">
      <div className="container top-inner">
        <span className="brand"><span className="dot" />Deskfolio</span>
        <span className="muted small">Support portal</span>
      </div>
    </header>
  );
}

export default async function PortalTicketPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { email?: string };
}) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) notFound();
  const t = await prisma.ticket.findUnique({
    where: { id },
    include: { messages: { orderBy: { createdAt: "asc" } } },
  });
  if (!t) notFound();

  const email = typeof searchParams?.email === "string" ? searchParams.email.trim().toLowerCase() : "";
  const verified = Boolean(email) && email === t.requesterEmail.toLowerCase();

  if (!verified) {
    return (
      <>
        <PortalHeader />
        <main className="container">
          <div className="portal-wrap">
            <div className="panel form-card">
              <p className="muted small">Ticket #{t.id} · {t.title}</p>
              <h1>Confirm your email</h1>
              <form method="get" action={`/portal/t/${t.id}`}>
                <label htmlFor="email">Email used to create the ticket</label>
                <input id="email" name="email" type="email" required autoFocus />
                <button className="btn mt16" type="submit">Open ticket</button>
              </form>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <PortalHeader />
      <main className="container">
        <div className="panel detail-card">
          <div className="detail-head">
            <h1>{t.title}</h1>
            <span className={`badge b-${t.status}`}>{cap(t.status)}</span>
          </div>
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
          {t.status === "closed" ? (
            <p className="muted small">This ticket is closed. Create a new ticket if you need more help.</p>
          ) : (
            <form action={addCustomerReply} className="reply-card">
              <input type="hidden" name="ticketId" value={t.id} />
              <input type="hidden" name="email" value={email} />
              <label htmlFor="reply">Add a reply</label>
              <textarea id="reply" name="body" rows={4} placeholder="Add more detail, or answer the support team..." required />
              <div className="mt12 right-actions">
                <button className="btn" type="submit">Send reply</button>
              </div>
            </form>
          )}
        </div>
      </main>
    </>
  );
}
