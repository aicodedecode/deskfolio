import { createPortalTicket } from "./actions";

export default function PortalPage({ searchParams }: { searchParams?: { error?: string } }) {
  return (
    <>
      <header className="top">
        <div className="container top-inner">
          <span className="brand"><span className="dot" />Deskfolio</span>
          <span className="muted small">Support portal</span>
        </div>
      </header>
      <main className="container">
        <div className="portal-wrap">
          <div className="panel form-card">
            <h1>Get help</h1>
            <p className="muted small">Describe the issue and the support team will reply on this page.</p>
            <form action={createPortalTicket}>
              <div className="grid2">
                <div>
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" placeholder="Priya Sharma" />
                </div>
                <div>
                  <label htmlFor="email">Your email</label>
                  <input id="email" name="email" type="email" placeholder="priya@example.com" required />
                </div>
              </div>
              <label htmlFor="title">Subject</label>
              <input id="title" name="title" placeholder="Short summary of the issue" required />
              <label htmlFor="body">Description</label>
              <textarea id="body" name="body" rows={6} placeholder="What happened, what you expected, and anything already tried." required />
              <div className="mt16 right-actions">
                <button className="btn" type="submit">Submit ticket</button>
              </div>
            </form>
            {searchParams?.error ? <p className="err mt12">Please fill in your email, a subject and a description.</p> : null}
          </div>
        </div>
      </main>
    </>
  );
}
