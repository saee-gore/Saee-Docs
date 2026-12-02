import Link from "next/link";
import { chapters, placeholderCookbook } from "../../lib/content";

export const metadata = { title: "Cookbooks · Saee Gore" };

// Sample entries to show the layout. Replace or remove once real cookbooks exist.
const mockCookbooks = [
  {
    title: "Structured outputs with typed schemas",
    level: "Beginner",
    chapters: 3,
    summary: "Get reliable JSON from a model, and reject any answer that does not match the schema.",
  },
  {
    title: "Guardrails for LLM apps",
    level: "Advanced",
    chapters: 4,
    summary: "Screen requests before a model sees them, and fail closed when a check cannot run.",
  },
];

export default function CookbooksIndex() {
  return (
    <main className="wrap">
      <section>
        <p className="eyebrow">Cookbooks</p>
        <h2>All cookbooks</h2>
        <div className="grid">
          <Link
            href="/cookbooks/jevlytics"
            className="card"
            style={{ textDecoration: "none", color: "var(--text)" }}
          >
            <span className="pill">{chapters.length} chapters · Beginner</span>
            <h3>Building Jevlytics</h3>
            <p>A plain-English analytics assistant, built around a rule: models suggest, the system decides.</p>
          </Link>

          <Link
            href="/cookbooks/when-not-to-use-jev"
            className="card"
            style={{ textDecoration: "none", color: "var(--text)" }}
          >
            <span className="pill">Guide · jev-1.13.0</span>
            <h3>When not to use Jev</h3>
            <p>The jobs Jev shouldn&rsquo;t do, what &ldquo;can&rsquo;t hallucinate&rdquo; covers, and every known failure mode with a reproduction and a workaround.</p>
          </Link>

          <article className="card placeholder">
            <span className="pill">Coming soon</span>
            <h3>{placeholderCookbook.title}</h3>
            <p>{placeholderCookbook.summary}</p>
          </article>
        </div>
      </section>
    </main>
  );
}
