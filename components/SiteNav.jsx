import Link from "next/link";
import { SITE } from "@/content/site";

/** The same bar on every page: name on the left, the rest on the right. */
export default function SiteNav({ current }) {
  return (
    <nav className="site-nav" aria-label="Main">
      <Link href="/" data-home aria-current={current === "home" ? "page" : undefined}>
        {SITE.name}
      </Link>
      <span>
        <Link href="/about/" aria-current={current === "about" ? "page" : undefined}>
          About
        </Link>
        <a href={SITE.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </span>
    </nav>
  );
}
