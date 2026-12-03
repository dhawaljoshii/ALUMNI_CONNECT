"use client";
import { useState } from "react";
import { departments } from "@/lib/data";

export default function Register() {
  const [kind, setKind] = useState<"alumni" | "student">("alumni");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    try {
      const res = await fetch(`${base}/api/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, kind }) });
      const json = await res.json();
      setMsg({ ok: res.ok, text: json.message });
    } catch {
      setMsg({ ok: false, text: "Could not reach the server. Check your connection and try again." });
    }
    setBusy(false);
  }

  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Register</h1><p>Your department verifies your enrolment details before your profile goes live.</p></div></div>
      <div className="wrap page">
        <div className="tabs" role="group" aria-label="Account type">
          <button type="button" aria-pressed={kind === "alumni"} onClick={() => setKind("alumni")}>I am an alumnus</button>
          <button type="button" aria-pressed={kind === "student"} onClick={() => setKind("student")}>I am a final-year student</button>
        </div>
        {msg && <div className={`notice ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</div>}
        <form className="form" onSubmit={onSubmit}>
          <fieldset><legend>Personal information</legend>
            <div className="fields">
              <div><label htmlFor="name">Full name</label><input id="name" name="name" required /></div>
              <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
              <div><label htmlFor="phone">Contact number</label><input id="phone" name="phone" type="tel" /></div>
              <div><label htmlFor="city">Current city</label><input id="city" name="city" /></div>
            </div>
          </fieldset>
          <fieldset><legend>Academic information</legend>
            <div className="fields">
              <div><label htmlFor="dept">Department</label><select id="dept" name="dept" required><option value="">Select</option>{departments.map(d => <option key={d}>{d}</option>)}</select></div>
              <div><label htmlFor="degree">Degree / course</label><input id="degree" name="degree" required /></div>
              <div><label htmlFor="enrol">Enrolment / registration number</label><input id="enrol" name="enrol" required /></div>
              <div><label htmlFor="year">{kind === "alumni" ? "Graduation year" : "Expected graduation year"}</label><input id="year" name="year" type="number" min="1970" max="2040" required /></div>
            </div>
          </fieldset>
          {kind === "alumni" && (
            <fieldset><legend>Professional information</legend>
              <div className="fields">
                <div><label htmlFor="status">Employment status</label>
                  <select id="status" name="status"><option>Employed</option><option>Self-employed</option><option>Entrepreneur</option><option>Studying</option><option>Seeking work</option></select></div>
                <div><label htmlFor="company">Company / organisation</label><input id="company" name="company" /></div>
                <div><label htmlFor="role">Designation</label><input id="role" name="role" /></div>
                <div><label htmlFor="industry">Industry</label><input id="industry" name="industry" /></div>
                <div><label htmlFor="linkedin">LinkedIn profile</label><input id="linkedin" name="linkedin" type="url" /></div>
              </div>
              <label className="check"><input type="checkbox" name="mentor" /> I can mentor students</label>
              <label className="check" style={{ margin: "8px 0 12px" }}><input type="checkbox" name="hiring" /> I can offer internships or jobs</label>
            </fieldset>
          )}
          <fieldset><legend>Privacy</legend>
            <label htmlFor="vis">Who can see my contact details?</label>
            <select id="vis" name="visibility" style={{ marginBottom: 12 }}>
              <option value="verified">Verified alumni and students</option><option value="dept">My department only</option><option value="private">Nobody</option>
            </select>
          </fieldset>
          <button className="btn" disabled={busy} type="submit">{busy ? "Submitting…" : "Submit for verification"}</button>
        </form>
      </div>
    </>
  );
}
