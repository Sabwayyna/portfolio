import Link from "next/link";
import ClearHandoff from "@/components/ClearHandoff";
import Media from "@/components/Media";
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

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const [lead, ...rest] = p.rows;

  // Side by side, each item gets width in proportion to its shape, so a row
  // always shares one height and nothing is cropped.
  const row = (items, first) => (
    <div
      key={items[0].src ?? items[0].video ?? items[0].youtube}
      className={items.length === 1 && ratio(items[0]) < 1 ? "row row-tall" : "row"}
    >
      {items.map((m) => (
        <figure key={m.src ?? m.video ?? m.youtube} style={{ "--r": ratio(m) }}>
          <Media slug={slug} item={m} first={first} />
        </figure>
      ))}
    </div>
  );

  return (
    <div className="page page-dark">
      <ClearHandoff />
      <SiteNav />
      <main>
        <h1>{p.title ?? p.name}</h1>
        {row(lead, true)}
        <div className="notes">
          <ul>
            {p.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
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
        </div>
        {rest.map((r) => row(r))}
        <Link className="next" href={`/work/${next.slug}/`}>
          <img src={asset(`cards/${next.slug}.webp`)} alt="" width="1200" height="800" loading="lazy" />
          <span>
            Next project
            <strong>{next.name}</strong>
          </span>
        </Link>
      </main>
    </div>
  );
}
