import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import TopBar from "@/components/TopBar";
import { createTicketAction } from "./actions";

export default async function NewTicketPage() {
  if (!(await isAdmin())) redirect("/login");
  return (
    <>
      <TopBar />
      <main className="container">
        <div className="panel form-card">
          <h1>New ticket</h1>
          <form action={createTicketAction}>
            <label htmlFor="title">Title</label>
            <input id="title" name="title" placeholder="Short summary of the issue" required />

            <div className="grid2">
              <div>
                <label htmlFor="requesterName">Requester name</label>
                <input id="requesterName" name="requesterName" placeholder="Priya Sharma" />
              </div>
              <div>
                <label htmlFor="requesterEmail">Requester email</label>
                <input id="requesterEmail" name="requesterEmail" type="email" placeholder="priya@example.com" required />
              </div>
            </div>

            <div className="grid2">
              <div>
                <label htmlFor="priority">Priority</label>
                <select id="priority" name="priority" defaultValue="normal">
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <div>
                <label htmlFor="tags">Tags (comma separated)</label>
                <input id="tags" name="tags" placeholder="billing, bug" />
              </div>
            </div>

            <label htmlFor="body">Description</label>
            <textarea id="body" name="body" rows={6} placeholder="What happened, what they expected, and anything already tried." />

            <div className="mt16 right-actions">
              <button className="btn" type="submit">Create ticket</button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
