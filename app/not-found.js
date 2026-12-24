import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1>This page wandered off.</h1>
        <p className="lead">The page you are looking for does not exist or has moved.</p>
        <div className="btns" style={{ marginTop: 24 }}>
          <Link className="btn" href="/">Back to home</Link>
          <Link className="btn ghost" href="/work/">See my work</Link>
        </div>
      </div>
    </section>
  );
}
