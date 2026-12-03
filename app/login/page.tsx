import Link from "next/link";

// UI only. Wire to NextAuth.js or the university SSO (see README).
export default function Login() {
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Sign in</h1><p>Use your registered email or university email.</p></div></div>
      <div className="wrap page">
        <form className="form" style={{ maxWidth: 440 }} action="/dashboard">
          <div className="fields" style={{ gridTemplateColumns: "1fr" }}>
            <div><label htmlFor="email">Email</label><input id="email" type="email" required autoComplete="email" /></div>
            <div><label htmlFor="pw">Password</label><input id="pw" type="password" required autoComplete="current-password" /></div>
          </div>
          <button className="btn" type="submit">Sign in</button>
          <p className="meta">New here? <Link href="/register">Create an account</Link></p>
        </form>
      </div>
    </>
  );
}
