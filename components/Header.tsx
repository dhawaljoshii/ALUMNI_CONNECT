import Link from "next/link";

const links = [
  ["/", "Home"], ["/directory", "Alumni Directory"], ["/opportunities", "Opportunities"],
  ["/departments", "Departments"], ["/events", "Events"], ["/dashboard", "Admin Panel"],
];

export default function Header() {
  return (
    <header>
      <div className="topbar">
        <div className="wrap">
          <span>Himachal Pradesh University, Summer Hill, Shimla – 171005</span>
          <a href="https://www.hpuniv.ac.in" target="_blank" rel="noreferrer">Main university website</a>
        </div>
      </div>
      <div className="brand">
        <div className="wrap brand-row">
          <div className="crest" aria-hidden="true">HPU</div>
          <div>
            <div className="uni">Himachal Pradesh University</div>
            <div className="sub">Alumni Connect &middot; HPU Shimla &amp; UIT Shimla</div>
          </div>
          <div className="auth">
            <Link href="/login" className="btn ghost">Sign in</Link>
            <Link href="/register" className="btn gold">Register</Link>
          </div>
        </div>
      </div>
      <nav aria-label="Primary">
        <div className="wrap">
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
      </nav>
    </header>
  );
}
