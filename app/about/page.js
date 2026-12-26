import Shell from "@/components/Shell";
import SiteNav from "@/components/SiteNav";
import { SITE } from "@/content/site";
import { asset } from "@/lib/asset";

export const metadata = { title: "About" };

export default function About() {
  const [hello, ...rest] = SITE.about;
  return (
    <Shell>
      <SiteNav current="about" />
      <main className="about">
        <img
          src={asset("work/about/portrait.webp")}
          alt="Sabrina Wu leaning on the back of a chair"
          width="1088"
          height="1107"
        />
        <div>
          <h1>{hello}</h1>
          <div className="prose">
            {rest.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <dl>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </dd>
            <dt>Instagram</dt>
            <dd>
              <a href={SITE.instagram.href} target="_blank" rel="noreferrer">
                {SITE.instagram.label}
              </a>
            </dd>
            <dt>LinkedIn</dt>
            <dd>
              <a href={SITE.linkedin.href} target="_blank" rel="noreferrer">
                {SITE.linkedin.label}
              </a>
            </dd>
          </dl>
          <p className="credit">
            Carousel adapted from Viscose by{" "}
            <a href="https://github.com/Yousuf-developer" target="_blank" rel="noreferrer">
              Yousuf Soomro
            </a>{" "}
            and{" "}
            <a href="https://github.com/MegD1/Ice-works-showcase" target="_blank" rel="noreferrer">
              ICE WORKS
            </a>
            .
          </p>
        </div>
      </main>
    </Shell>
  );
}
