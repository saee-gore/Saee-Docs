import Link from "next/link";
import { chapters, jevlytics, placeholderCookbook, site } from "../../../lib/content";

export const metadata = { title: "Building Jevlytics · Saee Gore" };

export default function JevlyticsCookbook() {
  return (
    <main className="wrap">
      <section>
        <p className="crumbs">
          <Link href="/cookbooks">Cookbooks</Link> / Jevlytics
        </p>
        <p className="eyebrow">Cookbook · {chapters.length} chapters</p>
        <h1 style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)" }}>Building Jevlytics</h1>
        <p className="lead">
          {jevlytics.summary} This cookbook walks through the design choices
          behind it, one chapter at a time.
        </p>

        <div className="prose" style={{ marginTop: "1.5rem" }}>
          <h3>Before you start</h3>
          <ul>
            <li>Python 3.11 or later</li>
            <li>PostgreSQL 16</li>
            <li>Node.js 20 or later</li>
          </ul>
          <p>
            The project is fictional-data only and runs locally. Follow the
            project's own{" "}
            <a href={`${jevlytics.repo}/blob/main/GETTING_STARTED.md`}>
              getting started guide
            </a>{" "}
            to set it up, then come back here to read why it is built this way.
          </p>
        </div>

        <ol className="chapter-list">
          {chapters.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/cookbooks/jevlytics/${c.slug}`}>
                <span className="chapter-num">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <strong>{c.title}</strong>
                  <br />
                  <span style={{ color: "var(--muted)" }}>{c.summary}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="muted-item">
            <div
              className="card placeholder"
              style={{ padding: "1rem 1.2rem", borderRadius: 10 }}
            >
              <span className="pill">Coming soon</span>
              <h3 style={{ marginTop: "0.4rem" }}>
                05 · {placeholderCookbook.title}
              </h3>
              <p>{placeholderCookbook.summary}</p>
            </div>
          </li>
        </ol>

        <p style={{ color: "var(--muted)", marginTop: "2rem", fontSize: "0.95rem" }}>
          Questions or corrections? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </main>
  );
}
