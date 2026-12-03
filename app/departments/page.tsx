import { alumni, departments } from "@/lib/data";

export default function Departments() {
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Departments</h1><p>Every department has its own alumni community, announcements and events.</p></div></div>
      <div className="wrap page">
        <div className="grid">
          {departments.map(d => (
            <div className="card" key={d}>
              <h3>{d}</h3>
              <p className="meta">{alumni.filter(a => a.dept === d).length} alumni in the demo directory</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
