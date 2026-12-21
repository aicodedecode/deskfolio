import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { cap, fmtDate } from "@/lib/format";
import TopBar from "@/components/TopBar";

const STATUSES = ["open", "pending", "resolved", "closed"];

export default async function TicketsPage({ searchParams }: { searchParams?: { status?: string } }) {
  if (!(await isAdmin())) redirect("/login");
  const all = await prisma.ticket.findMany({ orderBy: { createdAt: "desc" } });
  const counts: Record<string, number> = { all: all.length };
  for (const t of all) counts[t.status] = (counts[t.status] || 0) + 1;
  const status =
    searchParams?.status && STATUSES.includes(searchParams.status) ? searchParams.status : "all";
  const list = status === "all" ? all : all.filter((t) => t.status === status);

  return (
    <>
      <TopBar />
      <main className="container">
        <div className="stats">
          <div className="panel stat">
            <div className="n">{counts.all}</div>
            <div className="l">All tickets</div>
          </div>
          {STATUSES.map((s) => (
            <div className="panel stat" key={s}>
              <div className="n">{counts[s] || 0}</div>
              <div className="l">{cap(s)}</div>
            </div>
          ))}
        </div>

        <div className="list-head">
          <h1>Inbox</h1>
          <Link href="/tickets/new" className="btn">New ticket</Link>
        </div>

        <div className="filters">
          {["all", ...STATUSES].map((s) => (
            <Link
              key={s}
              href={s === "all" ? "/tickets" : `/tickets?status=${s}`}
              className={"chip" + (status === s ? " active" : "")}
            >
              {cap(s)} · {counts[s] || 0}
            </Link>
          ))}
        </div>

        <div className="panel list">
          {list.length === 0 ? (
            <div className="empty muted">No tickets here yet.</div>
          ) : (
            list.map((t) => (
              <Link href={`/tickets/${t.id}`} className="row" key={t.id}>
                <span className="muted ref">#{t.id}</span>
                <span>
                  <span className="title">{t.title}</span>
                  {t.tags ? <span className="tags"> · {t.tags.split(",").map((x) => x.trim()).join(" · ")}</span> : null}
                </span>
                <span className="muted small hide-sm">{t.requesterName}</span>
                <span><span className={`badge p-${t.priority}`}>{cap(t.priority)}</span></span>
                <span><span className={`badge b-${t.status}`}>{cap(t.status)}</span></span>
                <span className="muted small right hide-sm">{fmtDate(t.createdAt)}</span>
              </Link>
            ))
          )}
        </div>
      </main>
    </>
  );
}
