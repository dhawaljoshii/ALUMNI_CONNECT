import Link from "next/link";
import NotableAlumniSection from "@/components/NotableAlumniSection";

export default function NotableAlumniPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap page-head-row">
          <div>
            <h1>Notable Alumni</h1>
            <p>Distinguished alumni &amp; leadership featured on the official Himachal Pradesh University Alumni Portal.</p>
          </div>
          <Link href="/" className="btn gold">Back to Home</Link>
        </div>
      </div>

      <section className="wrap page">
        <NotableAlumniSection />
      </section>
    </>
  );
}
