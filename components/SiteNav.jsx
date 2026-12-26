import Link from "next/link";
import { SITE } from "@/content/site";

export default function SiteNav({ current }) {
  return (
    <nav className="site-nav" aria-label="Main">
      <Link href="/" aria-current={current === "home" ? "page" : undefined}>
        {SITE.name}
      </Link>
      <Link href="/about/" aria-current={current === "about" ? "page" : undefined}>
        About
      </Link>
      <a href={SITE.resume} target="_blank" rel="noreferrer">
        Resume
      </a>
    </nav>
  );
}
