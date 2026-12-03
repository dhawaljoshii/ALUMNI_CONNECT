"use client";
import { useMemo, useState } from "react";
import { alumni, departments } from "@/lib/data";

const statuses = ["Employed", "Self-employed", "Entrepreneur", "Studying", "Seeking work"];

export default function Directory() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");
  const [mentorOnly, setMentorOnly] = useState(false);

  const years = useMemo(() => Array.from(new Set(alumni.map(a => a.year))).sort((a, b) => b - a), []);
  const results = alumni.filter(a =>
    (!q || [a.name, a.company, a.industry, a.city, a.role].join(" ").toLowerCase().includes(q.toLowerCase())) &&
    (!dept || a.dept === dept) && (!year || a.year === Number(year)) &&
    (!status || a.status === status) && (!mentorOnly || a.mentor)
  );

  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Alumni directory</h1><p>Search by name, company, industry or city. Contact details appear only where the alumnus has made them visible.</p></div></div>
      <div className="wrap page">
        <div className="filters">
          <div><label htmlFor="q">Search</label><input id="q" value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Google, Pune, Law" /></div>
          <div><label htmlFor="d">Department</label>
            <select id="d" value={dept} onChange={e => setDept(e.target.value)}><option value="">All departments</option>{departments.map(d => <option key={d}>{d}</option>)}</select></div>
          <div><label htmlFor="y">Graduation year</label>
            <select id="y" value={year} onChange={e => setYear(e.target.value)}><option value="">All years</option>{years.map(y => <option key={y}>{y}</option>)}</select></div>
          <div><label htmlFor="s">Employment status</label>
            <select id="s" value={status} onChange={e => setStatus(e.target.value)}><option value="">Any status</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></div>
          <div style={{ alignSelf: "end" }}><label className="check"><input type="checkbox" checked={mentorOnly} onChange={e => setMentorOnly(e.target.checked)} /> Available to mentor</label></div>
        </div>
        <p className="meta" aria-live="polite">{results.length} alumni found</p>
        <div className="grid">
          {results.map(a => (
            <article className="card" key={a.id}>
              {a.mentor && <span className="tag green">Mentor</span>}
              <h3>{a.name}</h3>
              <p style={{ margin: 0 }}>{a.role}, {a.company}</p>
              <p className="meta">{a.degree}, {a.dept} &middot; Batch of {a.year}<br />{a.industry} &middot; {a.city}</p>
              <p className="meta">{a.email ? <a href={`mailto:${a.email}`}>{a.email}</a> : "Contact details are private"}</p>
            </article>
          ))}
        </div>
        {results.length === 0 && <div className="card">No alumni match these filters. Try removing one.</div>}
      </div>
    </>
  );
}
