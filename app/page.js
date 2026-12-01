import Link from "next/link";
import { site, jevlytics, placeholderCookbook, chapters } from "../lib/content";

const photos = [
  { src: "/gallery/dev-day.jpg", alt: "Saee seated in a large blue chair at a developer conference", caption: "Snowflake Dev Con" },
  { src: "/gallery/holiday-booth.jpg", alt: "Saee at a Happy Holidays booth", caption: "Happy Holidays" },
  { src: "/gallery/team.jpg", alt: "Saee with teammates in matching shirts", caption: "TabaPay Team Event" },
  { src: "/gallery/campus.jpg", alt: "Saee standing beside an office sign on a campus", caption: "Amazon Office Visit" },
  { src: "/gallery/googlebikeride.jpg", alt: "Saee visiting Google office", caption: "Riding Google bike" },
];

export default function Home() {
  return (
    <main>
      <div className="wrap">
        <section className="hero">
          <div>
            <p className="eyebrow">Developer educator</p>
            <h1>
              {site.name}
              <br />
              <span style={{ color: "var(--muted)" }}>{site.title}</span>
            </h1>
            <p className="lead">{site.bio}</p>
            <div className="buttons">
              <Link href="/cookbooks/jevlytics" className="btn primary">
                Read the Jevlytics cookbook
              </Link>
              <a href={site.github} className="btn">
                GitHub
              </a>
              <a href={`mailto:${site.email}`} className="btn">
                Email
              </a>
            </div>
          </div>
          <div className="hero-strip" aria-label="Photos of Saee">
            {photos.map((ph) => (
              <figure key={ph.src}>
                <img src={ph.src} alt={ph.alt} loading="lazy" />
                <figcaption>{ph.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      <div className="wrap">
        <div className="pair">
        <section id="projects">
          <p className="eyebrow">Projects</p>
          <h2>Selected work</h2>
          <div className="grid">
            <article className="card">
              <span className="pill">Local demo · fictional data</span>
              <h3>{jevlytics.name}</h3>
              <p>{jevlytics.summary}</p>
              <p>{jevlytics.status}</p>
              <div className="tags">
                {jevlytics.stack.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="links">
                <a href={jevlytics.repo}>Source on GitHub</a>
                <Link href="/cookbooks/jevlytics">Cookbook</Link>
              </div>
            </article>
          </div>
        </section>

        <section id="teaching">
          <p className="eyebrow">Teaching</p>
          <h2>Cookbooks</h2>
          <p className="lead">
            Worked examples that take a real project apart, one decision at a
            time.
          </p>
          <div className="grid">
            <Link href="/cookbooks/jevlytics" className="card" style={{ textDecoration: "none", color: "var(--text)" }}>
              <span className="pill">{chapters.length} chapters</span>
              <h3>Building Jevlytics: models suggest, rules decide</h3>
              <p>
                How the Jevlytics project separates what the models suggest
                from what the system is allowed to do, with the design choices
                behind it.
              </p>
              <div className="links">
                <span style={{ color: "var(--accent)" }}>Read the cookbook →</span>
              </div>
            </Link>
            <article className="card placeholder">
              <span className="pill">Coming soon</span>
              <h3>{placeholderCookbook.title}</h3>
              <p>{placeholderCookbook.summary}</p>
            </article>
          </div>
        </section>
        </div>

        {/* <section id="contact">
          <p className="eyebrow">Contact</p>
          <h2>Get in touch</h2>
          <ul className="contact-list">
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              GitHub: <a href={site.github}>github.com/saee-gore</a>
            </li>
          </ul>
        </section> */}
      </div>
    </main>
  );
}
