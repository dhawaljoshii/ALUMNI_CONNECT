import Link from "next/link";
import NotableAlumniSection from "@/components/NotableAlumniSection";
import { announcements, events, opportunities, stats } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <span className="hero-kicker">Himachal Pradesh University &middot; Summer Hill, Shimla</span>
          <h1>Connecting HPU’s past, present and future</h1>
          <p>
            The association of the Alumni, for Alumni and by Alumni. Find fellow graduates, explore
            notable alumni, share opportunities, and stay close to your department at HPU &amp; UIT Shimla.
          </p>
          <div className="cta">
            <Link href="/register" className="btn gold">Join as alumnus</Link>
            <Link href="/directory" className="btn ghost">Browse the directory</Link>
            <Link href="/notable-alumni" className="btn crimson">Notable Alumni</Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats">
          <div className="stat"><b>{stats.alumni.toLocaleString("en-IN")}</b><span>Registered alumni</span></div>
          <div className="stat"><b>{stats.departments}</b><span>Departments</span></div>
          <div className="stat"><b>{stats.companies.toLocaleString("en-IN")}</b><span>Organisations</span></div>
          <div className="stat"><b>{stats.mentors}</b><span>Alumni mentors</span></div>
        </div>

        <section className="block" id="notable-alumni">
          <div className="heading">
            <h2>Notable Alumni</h2>
            <Link href="/notable-alumni">View all</Link>
          </div>
          <NotableAlumniSection compact />
        </section>

        <section className="block">
          <div className="heading"><h2>Announcements</h2></div>
          <ul className="list">
            {announcements.map(a => (
              <li key={a.id}><span><span className="tag">{a.tag}</span><br />{a.title}</span><span className="meta">{a.date}</span></li>
            ))}
          </ul>
        </section>

        <section className="block">
          <div className="heading"><h2>Latest opportunities</h2><Link href="/opportunities">View all</Link></div>
          <div className="grid">
            {opportunities.slice(0, 3).map(o => (
              <div className="card" key={o.id}>
                <span className="tag gold">{o.type}</span>
                <h3>{o.title}</h3>
                <p className="meta">{o.org} &middot; {o.loc}</p>
                <p className="meta">Shared by {o.by}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="block">
          <div className="heading"><h2>Upcoming events</h2><Link href="/events">All events</Link></div>
          <div className="grid">
            {events.slice(0, 3).map(e => (
              <div className="card event" key={e.id}>
                <div className="date">{e.date}</div>
                <div><h3>{e.title}</h3><p className="meta">{e.dept}<br />{e.where}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="block page">
          <div className="heading"><h2>How it works</h2></div>
          <div className="grid">
            <div className="card"><h3>Final-year students</h3><p className="meta">Your department registers you. After graduation your account becomes an alumni account automatically.</p></div>
            <div className="card"><h3>Alumni</h3><p className="meta">Register with your enrolment number. Your department verifies your profile before it goes live.</p></div>
            <div className="card"><h3>Departments and Placement Cell</h3><p className="meta">Manage alumni records, post announcements and invite alumni to lectures and events.</p></div>
          </div>
        </section>
      </div>
    </>
  );
}
