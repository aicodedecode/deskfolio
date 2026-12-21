import Link from "next/link";

export default function ThanksPage({ searchParams }: { searchParams?: { id?: string; email?: string } }) {
  const id = typeof searchParams?.id === "string" ? searchParams.id : "";
  const email = typeof searchParams?.email === "string" ? searchParams.email : "";
  return (
    <>
      <header className="top">
        <div className="container top-inner">
          <span className="brand"><span className="dot" />Deskfolio</span>
          <span className="muted small">Support portal</span>
        </div>
      </header>
      <div className="portal-wrap">
        <div className="panel login-card">
          <h1>Ticket #{id} created</h1>
          <p className="muted small">The support team will reply on this page. Save this link to track the conversation:</p>
          <p>
            <Link className="ticket-link" href={`/portal/t/${id}?email=${encodeURIComponent(email)}`}>
              Open ticket #{id}
            </Link>
          </p>
          <Link href="/portal" className="muted small">Submit another ticket</Link>
        </div>
      </div>
    </>
  );
}
