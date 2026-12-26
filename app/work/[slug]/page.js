import Link from "next/link";
import Media from "@/components/Media";
import Shell from "@/components/Shell";
import SiteNav from "@/components/SiteNav";
import { PROJECTS } from "@/content/projects";
import { asset } from "@/lib/asset";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  const title = p.title ?? p.name;
  return {
    title,
    description: p.text.at(-1),
    openGraph: { title, images: [`/cards/${slug}.webp`] },
  };
}

const ratio = (m) => (m.youtube ? 16 / 9 : m.w / m.h);
const keyOf = (m) => m.src ?? m.video ?? m.youtube;

// Side by side, each item gets width in proportion to its shape, so a row
// always shares one height and nothing is cropped.
function Row({ slug, items, lead }) {
  const shape = items.reduce((sum, m) => sum + ratio(m), 0);
  return (
    <div className={lead ? "row row-lead" : shape < 1 ? "row row-tall" : "row"} style={{ "--shape": shape }} data-lead={lead || undefined}>
      {items.map((m) => (
        <figure key={keyOf(m)} style={{ "--r": ratio(m) }}>
          <Media slug={slug} item={m} first={lead} />
        </figure>
      ))}
    </div>
  );
}

function Neighbour({ project, label }) {
  return (
    <Link href={`/work/${project.slug}/`} data-project={project.slug}>
      <img src={asset(`cards/${project.slug}.webp`)} alt="" width="1200" height="800" loading="lazy" />
      <span>{project.name}</span>
      <span>{label}</span>
    </Link>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const n = PROJECTS.length;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const p = PROJECTS[i];
  const [lead, ...rest] = p.rows;

  return (
    <Shell key={slug} slug={slug} cell={i}>
      <SiteNav />
      <main>
        {/* The same three labels that sit around the card in the carousel. */}
        <header className="label" data-fade>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <h1>{p.name}</h1>
          <span className="medium">{p.medium}</span>
        </header>
        <Row slug={slug} items={lead} lead />
        <div data-fade>
          <section className="notes">
            <div>
              {p.title && p.title !== p.name && <h2>{p.title}</h2>}
              <ul>
                {p.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="prose">
              {p.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {p.links?.map((l) => (
                <p key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </p>
              ))}
            </div>
          </section>
          {rest.map((r) => (
            <Row key={keyOf(r[0])} slug={slug} items={r} />
          ))}
          <nav className="neighbours" aria-label="More projects">
            <Neighbour project={PROJECTS[(i - 1 + n) % n]} label="Previous" />
            <Neighbour project={PROJECTS[(i + 1) % n]} label="Next" />
          </nav>
        </div>
      </main>
    </Shell>
  );
}
