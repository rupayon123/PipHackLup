import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { reportIssueUrl } from "@/lib/support";

export default function PrivacyPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="PipHackLup keeps data collection narrow and focused on hackathon operations."
      />

      <section className="card">
        <h2>Data We Process</h2>
        <p className="small">
          PipHackLup may process Discord server IDs, user IDs, display names, roles, team profiles, queue tickets, moderation
          case details, audit events, and organizer settings needed to run hackathon workflows.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>How Data Is Used</h2>
        <p className="small">
          Data is used to provide onboarding, team formation, help queues, moderation workflows, dashboards, exports, and
          bot diagnostics. PipHackLup does not sell personal data.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Website Traffic</h2>
        <p className="small">
          To see how often people use this website and its support form, Rupayon’s Mission Control counts page loads and
          ticket form opens. It keeps totals by website in five-minute intervals for 30 days. Loading a page again counts
          as another load.
        </p>
        <p className="small">
          These counters use no cookies or visitor IDs. They do not build profiles or include page URLs or form contents.
          If your browser signals Global Privacy Control or Do Not Track, we skip both counts.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Message Content</h2>
        <p className="small">
          PipHackLup is designed to work without Discord's Message Content intent for the first public release. Reports and
          moderation cases may include details submitted by users or staff, such as message links or written reasons.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Retention and Removal</h2>
        <p className="small">
          Hackathon event data is retained until an organizer exports, deletes, or requests removal. To request data removal or report
          a privacy concern, <a href={reportIssueUrl} referrerPolicy="no-referrer">submit a ticket</a>.
          Your report, email address and any name or screenshots you include go to Rupayon’s private inbox.
          Keep sensitive details out of your report.
        </p>
      </section>
    </AppShell>
  );
}
