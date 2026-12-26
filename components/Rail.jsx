import Link from "next/link";
import { SITE } from "@/content/site";
import { PROJECTS } from "@/content/projects";

/**
 * The left column, identical on every page: name, About, Resume, then every
 * project. On the homepage the carousel lights up the title it is showing.
 */
export default function Rail({ current, cell, listRef, itemsRef, waiting }) {
  return (
    <nav className="rail" aria-label="Main">
      <Link href="/" data-home aria-current={current === "home" ? "page" : undefined}>
        {SITE.name}
      </Link>
      <Link href="/about/" aria-current={current === "about" ? "page" : undefined}>
        About
      </Link>
      <a href={SITE.resume} target="_blank" rel="noreferrer">
        Resume
      </a>
      <ul ref={listRef} aria-label="Projects" style={waiting ? { opacity: 0 } : undefined}>
        {PROJECTS.map((p, i) => (
          <li
            key={p.slug}
            aria-current={i === cell ? "page" : undefined}
            ref={
              itemsRef &&
              ((el) => {
                itemsRef.current[i] = el;
              })
            }
          >
            <Link href={`/work/${p.slug}/`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
