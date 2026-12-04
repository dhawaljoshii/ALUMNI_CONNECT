import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div>
          <strong>Address</strong>
          <p>
            Himachal Pradesh University<br />
            Summer Hill, Shimla – 171005<br />
            <a href="https://www.hpuniv.ac.in" target="_blank" rel="noreferrer">www.hpuniv.ac.in</a><br />
            <a href="mailto:hpualumniassociation@gmail.com">hpualumniassociation@gmail.com</a><br />
            Phone: 9418006194, 9816204444
          </p>
        </div>
        <div>
          <strong>Quick Links</strong>
          <ul className="foot-links">
            <li><Link href="/notable-alumni">Notable Alumni</Link></li>
            <li><Link href="/directory">Alumni Directory</Link></li>
            <li><Link href="/opportunities">Internships &amp; Jobs</Link></li>
            <li><Link href="/departments">Departments</Link></li>
            <li><Link href="/events">Events</Link></li>
          </ul>
        </div>
        <div>
          <strong>Alumni Connect</strong>
          <p>
            The association of the Alumni, for Alumni and by Alumni — connecting Himachal Pradesh University
            graduates and students across all departments and batches.
          </p>
        </div>
      </div>
      <div className="copy">&copy; {new Date().getFullYear()} Himachal Pradesh University, Shimla. All rights reserved.</div>
    </footer>
  );
}
