const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();

const tickets = [
  { title: "Cannot export reports to PDF", body: "Since yesterday the Export button on the Reports page spins for a while and then nothing downloads. Tried Chrome and Firefox, cleared cache, same result. This report goes to my manager every Friday so I need it working soon.", requesterName: "Priya Sharma", requesterEmail: "priya.sharma@brightloop.io", priority: "high", status: "open", tags: "bug, reports", ago: 0.2 },
  { title: "SSO login loop on Safari", body: "Signing in with Google works on Chrome but on Safari it bounces back to the login screen forever. Two of my teammates on Macs see the same thing. Chrome on the same Mac is fine.", requesterName: "Daniel Osei", requesterEmail: "daniel@northbeam.co", priority: "urgent", status: "open", tags: "bug, sso", ago: 0.6 },
  { title: "Card charged twice for the same invoice", body: "My bank shows two charges of the same amount on the 14th for invoice INV-2041. Only one invoice in my billing page. Please refund the duplicate.", requesterName: "Meera Iyer", requesterEmail: "meera@finlight.in", priority: "high", status: "pending", tags: "billing", ago: 1.1 },
  { title: "How do I add teammates to my workspace?", body: "I am on the Team plan and cannot find where to invite colleagues. Is there a seat limit on my plan?", requesterName: "Tom Becker", requesterEmail: "tom.becker@labninelabs.com", priority: "normal", status: "open", tags: "onboarding", ago: 1.8 },
  { title: "Webhook rate limits for the events API", body: "We send around 5,000 events per hour during peak and started receiving 429s. What are the exact rate limits and can they be raised for our plan?", requesterName: "Ananya Rao", requesterEmail: "ananya@stackforge.dev", priority: "normal", status: "open", tags: "api, integrations", ago: 2.4 },
  { title: "Data export request (all account data)", body: "Per our data processing agreement we need a full export of all data associated with our workspace, in a machine-readable format. Please advise on the process and timeline.", requesterName: "Lucas Fernandes", requesterEmail: "lucas@verdantly.eu", priority: "high", status: "open", tags: "privacy, compliance", ago: 3.2 },
  { title: "Mobile app crashes when uploading photos", body: "On the Android app, uploading any photo over 5 MB crashes the app immediately. Version 4.2.1 on a Pixel 8. Downgrading to 4.1 avoided it.", requesterName: "Sara Khan", requesterEmail: "sara.khan@palletpro.app", priority: "urgent", status: "pending", tags: "bug, mobile", ago: 4.0 },
  { title: "Feature request: dark mode for the dashboard", body: "Our ops team stares at the dashboard all day and the bright theme is rough in the evenings. A dark mode would be a small change with a big quality of life win.", requesterName: "Vikram Nair", requesterEmail: "vikram@driftworks.io", priority: "low", status: "open", tags: "feature-request", ago: 5.5 },
  { title: "Trial extension request", body: "We are still evaluating the product with two more stakeholders and need about two more weeks of the trial before deciding on the annual plan.", requesterName: "Emma Lindqvist", requesterEmail: "emma@harborstack.se", priority: "low", status: "resolved", tags: "billing, trial", ago: 6.7 },
  { title: "Invoice shows old plan price after upgrade", body: "We upgraded from Starter to Growth last week but the latest invoice still shows the Starter price. The plan page shows Growth. Please correct the invoice.", requesterName: "Rohit Malhotra", requesterEmail: "rohit@quantivo.in", priority: "normal", status: "resolved", tags: "billing", ago: 8.1 },
  { title: "How to rotate the API key safely?", body: "An ex-contractor still has our production API key. What is the correct way to rotate it without downtime for our background jobs?", requesterName: "Jonas Weber", requesterEmail: "jonas@atlasgrid.de", priority: "high", status: "closed", tags: "security, api", ago: 9.4 },
  { title: "Email notifications arrive hours late", body: "Ticket notification emails reach my inbox 2 to 4 hours after the event. Slack notifications arrive instantly, so it seems specific to email delivery.", requesterName: "Fatima Noor", requesterEmail: "fatima@lenswork.media", priority: "normal", status: "closed", tags: "notifications", ago: 10.6 }
];

async function main() {
  await prisma.ticket.deleteMany();
  for (const t of tickets) {
    const created = new Date(now - t.ago * DAY);
    await prisma.ticket.create({
      data: {
        title: t.title,
        body: t.body,
        requesterName: t.requesterName,
        requesterEmail: t.requesterEmail,
        priority: t.priority,
        status: t.status,
        tags: t.tags,
        createdAt: created,
        updatedAt: new Date(created.getTime() + 3 * 60 * 60 * 1000)
      }
    });
  }
  console.log("Seeded " + tickets.length + " tickets.");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
