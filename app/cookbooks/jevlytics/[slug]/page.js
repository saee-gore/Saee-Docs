import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters } from "../../../../lib/content";

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const chapter = chapters.find((c) => c.slug === slug);
  return { title: chapter ? `${chapter.title} · Jevlytics cookbook` : "Not found" };
}

function Block({ block }) {
  switch (block.type) {
    case "h":
      return <h2>{block.text}</h2>;
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "note":
      return <div className="note">{block.text}</div>;
    default:
      return null;
  }
}

export default async function ChapterPage({ params }) {
  const { slug } = await params;
  const index = chapters.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const chapter = chapters[index];
  const prev = chapters[index - 1];
  const next = chapters[index + 1];

  return (
    <main className="wrap">
      <section>
        <p className="crumbs">
          <Link href="/cookbooks">Cookbooks</Link> /{" "}
          <Link href="/cookbooks/jevlytics">Jevlytics</Link> / Chapter{" "}
          {index + 1}
        </p>
        <p className="eyebrow">Chapter {String(index + 1).padStart(2, "0")}</p>
        <h1 style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)" }}>{chapter.title}</h1>
        <p className="lead">{chapter.summary}</p>

        <article className="prose" style={{ marginTop: "2rem" }}>
          {chapter.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </article>

        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            marginTop: "3rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          {prev ? (
            <Link href={`/cookbooks/jevlytics/${prev.slug}`}>← {prev.title}</Link>
          ) : (
            <Link href="/cookbooks/jevlytics">← Cookbook overview</Link>
          )}
          {next ? (
            <Link href={`/cookbooks/jevlytics/${next.slug}`}>{next.title} →</Link>
          ) : (
            <span style={{ color: "var(--muted)" }}>More chapters coming soon</span>
          )}
        </nav>
      </section>
    </main>
  );
}
