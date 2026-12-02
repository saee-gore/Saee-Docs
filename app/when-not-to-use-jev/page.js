import Link from "next/link";
import {
  guide,
  setupCode,
  elsewhere,
  hallucinate,
  jaggednessIntro,
  jagged,
  optionOrder,
  checklist,
  sources,
} from "../../lib/jevGuide";
import { site } from "../../lib/content";
import { getRun } from "../../lib/jevCases";
import { JevKeyProvider, JevKeyPanel } from "../../components/jev/JevKey";
import LiveRun from "../../components/jev/LiveRun";

export const metadata = {
  title: "When not to use Jev · Saee Gore",
  description:
    "The jobs Jev shouldn't do, what its no-hallucination guarantee covers, and every known jev-1.13 failure mode with a reproduction and a workaround.",
};

function Code({ children, label = "python" }) {
  return (
    <figure className="code">
      <figcaption>{label}</figcaption>
      <pre>
        <code>{children}</code>
      </pre>
    </figure>
  );
}

function SourceLinks({ ids }) {
  if (!ids?.length) return null;
  return (
    <p className="source-line">
      Source:{" "}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && ", "}
          <a href={sources[id].url}>
            {sources[id].publisher}, {sources[id].title}
          </a>
        </span>
      ))}
    </p>
  );
}

function Published({ data }) {
  const src = sources[data.source];
  return (
    <div className="published">
      <p className="published-label">Published result</p>
      <p>{data.note}</p>
      <table className="data-table">
        {data.head && (
          <thead>
            <tr>
              {data.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {data.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {data.after && <p>{data.after}</p>}
      <p className="source-line">
        <a href={src.url}>
          {src.publisher}, {src.title}
        </a>
      </p>
    </div>
  );
}

// One failure mode: what goes wrong, how to reproduce it, what to use instead.
function Failure({ item, nested = false }) {
  const Heading = nested ? "h4" : "h3";
  return (
    <>
      {item.summary && !nested && <p className="jag-summary">{item.summary}</p>}
      {nested && <Heading>{item.title}</Heading>}
      <p>{item.problem}</p>

      <p className="step-label">Reproduce</p>
      <Code>{item.repro}</Code>
      {getRun(item.id, "repro") && <LiveRun caseId={item.id} runId="repro" />}

      {item.published && <Published data={item.published} />}

      <p className="step-label">What to look for</p>
      <p>{item.lookFor}</p>

      <p className="step-label">Instead</p>
      <ul>
        {item.instead.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {item.fix && <Code label="python · workaround">{item.fix}</Code>}
      {item.fix && getRun(item.id, "fix") && <LiveRun caseId={item.id} runId="fix" />}
      {item.link && (
        <p>
          <Link href={item.link.href}>{item.link.text} →</Link>
        </p>
      )}
    </>
  );
}

function JaggedEntry({ item, number, tag }) {
  return (
    <article className="jag" id={item.id}>
      <header className="jag-head">
        <span className="chapter-num">{String(number).padStart(2, "0")}</span>
        <h3>
          <a href={`#${item.id}`} className="anchor">
            {item.title}
          </a>
        </h3>
        {tag && <span className="pill">{tag}</span>}
      </header>
      {item.parts ? (
        <>
          <p className="jag-summary">{item.summary}</p>
          {item.parts.map((part) => (
            <section className="jag-part" id={part.id} key={part.id}>
              <Failure item={part} nested />
            </section>
          ))}
        </>
      ) : (
        <Failure item={item} />
      )}
      <SourceLinks ids={item.sources} />
    </article>
  );
}

const toc = [
  { href: "#elsewhere", text: "Jobs that belong elsewhere" },
  { href: "#hallucinate", text: "What “can’t hallucinate” means" },
  { href: "#checklist", text: "Before you ship" },
  { href: "#jaggedness", text: "The jev-1.13 jaggedness list" },
  { href: "#run-live", text: "Run the cases live", sub: true },
  ...jagged.map((j, i) => ({ href: `#${j.id}`, text: j.title, sub: true, n: i + 1 })),
  { href: `#${optionOrder.id}`, text: optionOrder.title, sub: true, n: jagged.length + 1 },
  { href: "#sources", text: "Sources" },
];

export default function WhenNotToUseJev() {
  return (
    <main className="wrap">
      <section>
        <p className="crumbs">
          <Link href="/cookbooks">Cookbooks</Link> / Guides
        </p>
        <p className="eyebrow">Guide · {guide.model}</p>
        <h1 style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)" }}>{guide.title}</h1>
        <p className="lead">{guide.lead}</p>
        <p className="checked">Sources checked on {guide.checkedOn}.</p>

        <div className="guide-layout">
          <nav className="toc" aria-label="On this page">
            <p className="eyebrow">On this page</p>
            <ol>
              {toc.map((t) => (
                <li key={t.href} className={t.sub ? "sub" : undefined}>
                  <a href={t.href}>
                    {t.n && <span className="toc-num">{t.n}</span>}
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <JevKeyProvider>
          <article className="prose guide">
            <div className="note">
              <strong>Version note.</strong> {guide.versionNote}{" "}
              <a href={sources.typesafeModels.url}>TypeSafe models page</a>
            </div>

            {/* Part 1 */}
            <h2 id="elsewhere">Jobs that belong elsewhere</h2>
            <p>{elsewhere.intro}</p>
            <div className="table-scroll">
              <table className="data-table route-table">
                <thead>
                  <tr>
                    <th>Job</th>
                    <th>Use instead</th>
                    <th>Why not Jev</th>
                    <th>Jev&rsquo;s part</th>
                  </tr>
                </thead>
                <tbody>
                  {elsewhere.rows.map((r) => (
                    <tr key={r.job}>
                      <th scope="row">
                        {r.job}
                        <span className="cell-sub">{r.example}</span>
                      </th>
                      <td>
                        <strong>{r.use}</strong>
                      </td>
                      <td>
                        {r.why}{" "}
                        <a href={sources[r.source].url} className="cite">
                          [{sources[r.source].publisher}]
                        </a>
                      </td>
                      <td>{r.jevPart}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              {elsewhere.jevlyticsNote}{" "}
              <Link href="/cookbooks/jevlytics/design-rule">Read the design rule →</Link>
            </p>

            {/* Part 2 */}
            <h2 id="hallucinate">&ldquo;Can&rsquo;t hallucinate&rdquo; means valid JSON, not a correct answer</h2>
            <p>{hallucinate.explanation}</p>
            <div className="two-col">
              <div className="mini-card yes">
                <p className="step-label">Guaranteed</p>
                <ul>
                  {hallucinate.guarantees.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
              <div className="mini-card no">
                <p className="step-label">Not guaranteed</p>
                <ul>
                  {hallucinate.doesNot.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p>{hallucinate.example}</p>
            <p>
              <strong>{hallucinate.whyWorse}</strong>
            </p>
            <h3>Check the value, not just the format</h3>
            <ul>
              {hallucinate.practices.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Code>{hallucinate.confidenceCode}</Code>
            <p>{hallucinate.jevlyticsNote}</p>
            <SourceLinks ids={["opentweet", "typesafeJag"]} />

            {/* Part 3 */}
            <h2 id="checklist">Before you ship</h2>
            <ol className="checklist">
              {checklist.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>

            {/* Part 4 */}
            <h2 id="jaggedness">The jev-1.13 jaggedness list</h2>
            <p>{jaggednessIntro.text}</p>
            <p>{jaggednessIntro.howToRead}</p>
            <h3>Setup used by every reproduction</h3>
            <Code>{setupCode}</Code>
            <p className="source-line">
              SDK call shapes follow the{" "}
              <a href={sources.datacamp.url}>DataCamp Jev API tutorial</a>. Live runs
              send the equivalent JSON to TypeSafe&rsquo;s{" "}
              <a href={sources.typesafeApi.url}>System One endpoint</a>.
            </p>
            <JevKeyPanel />

            {jagged.map((item, i) => (
              <JaggedEntry key={item.id} item={item} number={i + 1} />
            ))}

            <p className="divider-note">{jaggednessIntro.changed}</p>
            <JaggedEntry
              item={optionOrder}
              number={jagged.length + 1}
              tag="Added on the current page"
            />

            <h2 id="sources">Sources</h2>
            <ul className="sources">
              {Object.entries(sources).map(([id, s]) => (
                <li key={id}>
                  <a href={s.url}>{s.title}</a>{" "}
                  <span style={{ color: "var(--muted)" }}>· {s.publisher}</span>
                </li>
              ))}
            </ul>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
              Found a failure mode that isn&rsquo;t here, or one that a newer
              version fixed? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </article>
          </JevKeyProvider>
        </div>
      </section>
    </main>
  );
}
