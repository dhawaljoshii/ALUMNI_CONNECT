import { opportunities } from "@/lib/data";

export default function Opportunities() {
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Opportunities</h1><p>Internships, jobs, referrals and research positions shared by HPU alumni.</p></div></div>
      <div className="wrap page">
        <div className="scroll">
          <table>
            <thead><tr><th>Type</th><th>Position</th><th>Organisation</th><th>Location</th><th>Shared by</th><th>Posted</th></tr></thead>
            <tbody>
              {opportunities.map(o => (
                <tr key={o.id}><td><span className="tag gold">{o.type}</span></td><td><strong>{o.title}</strong></td><td>{o.org}</td><td>{o.loc}</td><td>{o.by}</td><td>{o.posted}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="meta" style={{ marginTop: 16 }}>Verified alumni can post opportunities from their account. Postings are reviewed by the Placement Cell.</p>
      </div>
    </>
  );
}
