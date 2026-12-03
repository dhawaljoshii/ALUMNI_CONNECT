import { events } from "@/lib/data";

export default function Events() {
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Events and activities</h1><p>Reunions, workshops, guest lectures and seminars.</p></div></div>
      <div className="wrap page">
        <div className="grid">
          {events.map(e => (
            <div className="card event" key={e.id}>
              <div className="date">{e.date}</div>
              <div><span className="tag">{e.dept}</span><h3>{e.title}</h3><p className="meta">{e.where}</p></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
