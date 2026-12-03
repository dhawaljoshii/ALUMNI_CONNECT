import { deptCounts, stats } from "@/lib/data";

const queue = [
  { name: "Mohit Sood", dept: "Commerce", year: 2020, enrol: "HPU/COM/2017/114" },
  { name: "Ritu Bhardwaj", dept: "Law (UILS)", year: 2018, enrol: "HPU/LAW/2015/052" },
  { name: "Karan Mehta", dept: "Computer Science (UIIT)", year: 2022, enrol: "HPU/IT/2018/207" },
];
const roles = [
  ["Super Admin", "Full platform control"], ["University Admin", "University information and announcements"],
  ["Department Admin", "Department students and alumni"], ["HOD / Faculty", "Announcements, events, academic opportunities"],
  ["Placement Cell", "Placement opportunities and updates"], ["Alumni", "Profile, opportunities, mentoring"], ["Student", "Directory, opportunities, updates"],
];

// Demo screen. Protect this route with role-based middleware before going live.
export default function Dashboard() {
  const max = Math.max(...deptCounts.map(d => d.count));
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Administration panel</h1><p>Registrations, verification and alumni statistics.</p></div></div>
      <div className="wrap page">
        <div className="grid" style={{ marginBottom: 24 }}>
          <div className="stat"><b>{stats.alumni.toLocaleString("en-IN")}</b><span>Total alumni</span></div>
          <div className="stat"><b>{queue.length}</b><span>Awaiting verification</span></div>
          <div className="stat"><b>{stats.mentors}</b><span>Mentors</span></div>
          <div className="stat"><b>{stats.companies.toLocaleString("en-IN")}</b><span>Organisations</span></div>
        </div>
        <div className="two">
          <div>
            <h2>Alumni by department</h2>
            <div className="card">
              {deptCounts.map(d => (
                <div className="bar-row" key={d.dept}><span>{d.dept}</span><div className="bar"><i style={{ width: `${(d.count / max) * 100}%` }} /></div><span>{d.count}</span></div>
              ))}
            </div>
          </div>
          <div>
            <h2>Verification queue</h2>
            <div className="scroll"><table>
              <thead><tr><th>Name</th><th>Department</th><th>Enrolment no.</th><th>Action</th></tr></thead>
              <tbody>{queue.map(q => (
                <tr key={q.enrol}><td>{q.name}<br /><span className="meta">Batch {q.year}</span></td><td>{q.dept}</td><td>{q.enrol}</td>
                  <td><button className="btn" style={{ padding: "4px 10px" }}>Approve</button></td></tr>
              ))}</tbody>
            </table></div>
          </div>
        </div>
        <h2 style={{ marginTop: 28 }}>Roles and access</h2>
        <div className="scroll"><table><thead><tr><th>Role</th><th>Responsibility</th></tr></thead>
          <tbody>{roles.map(([r, d]) => <tr key={r}><td><strong>{r}</strong></td><td>{d}</td></tr>)}</tbody></table></div>
      </div>
    </>
  );
}
