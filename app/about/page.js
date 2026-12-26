import Portrait from "@/components/Portrait";
import Shell from "@/components/Shell";
import { SITE } from "@/content/site";
import { asset } from "@/lib/asset";

export const metadata = { title: "About" };

export default function About() {
  const { name, text, links } = SITE.about;
  return (
    <Shell current="about">
      <div className="about">
        <Portrait
          src={asset("work/about/portrait.webp")}
          alt="Sabrina leaning on the back of a chair"
          width="1088"
          height="1107"
        />
        <div>
          <h1>{name}</h1>
          <div className="prose">
            {text.map((lines) => (
              <p key={lines[0]}>
                {lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
            ))}
          </div>
          <dl>
            {links.map((l) => (
              <div key={l.label}>
                <dt>{l.label}</dt>
                <dd>
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  >
                    {l.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Shell>
  );
}
