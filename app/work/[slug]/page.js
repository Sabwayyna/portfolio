import Media from "@/components/Media";
import Shell from "@/components/Shell";
import { PROJECTS } from "@/content/projects";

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

/**
 * Every row spans the column edge to edge, cut into one, two or three equal
 * parts, so the gaps line up all the way down the page:
 *   one     full width; an upright piece stands whole on a full-width panel
 *   halves  two of a similar shape
 *   thirds  three, or a wide one (two parts) beside an upright one (one part)
 */
function Row({ slug, items, lead }) {
  const shapes = items.map(ratio);
  const mixed = items.length === 2 && Math.min(...shapes) < 1 && Math.max(...shapes) >= 1;
  const upright = items.length === 1 && shapes[0] < 1;
  const kind = upright ? "panel" : items.length === 1 ? "one" : items.length === 3 || mixed ? "thirds" : "halves";
  const shape = mixed ? Math.min(...shapes) : shapes.reduce((a, b) => a + b, 0) / items.length;
  return (
    <div className={`row row-${kind}`} style={{ "--shape": shape }} data-lead={lead || undefined}>
      {items.map((m, i) => (
        <figure key={keyOf(m)} data-wide={(mixed && shapes[i] >= 1) || undefined}>
          <Media slug={slug} item={m} first={lead} />
        </figure>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const p = PROJECTS[i];
  const [lead, ...rest] = p.rows;

  return (
    <Shell key={slug} slug={slug} cell={i}>
      <Row slug={slug} items={lead} lead />
      <div data-fade>
        {/* The same labels that sit under the card in the carousel. */}
        <header className="label">
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <h1>{p.name}</h1>
          <span className="medium">{p.medium}</span>
        </header>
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
      </div>
    </Shell>
  );
}
