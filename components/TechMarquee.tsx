import { stack } from "@/lib/data";
import { dict, type Lang } from "@/lib/i18n";

export default function TechMarquee({ lang }: { lang: Lang }) {
  return (
    <section className="marquee" aria-labelledby="stack-heading">
      <div className="wrap">
        <h2 id="stack-heading" className="visually-hidden">
          {dict[lang].marquee}
        </h2>
      </div>
      <div className="marquee__viewport">
        {/* one set is aria-hidden so screen readers only read the list once */}
        {[false, true].map((clone) => (
          <ul
            key={String(clone)}
            className="marquee__track"
            role="list"
            aria-hidden={clone || undefined}
          >
            {stack.map((tech) => (
              <li className="marquee__item" key={tech.name}>
                <span
                  className="marquee__icon"
                  style={{ "--icon": `url("/tech/${tech.icon}.svg")` } as React.CSSProperties}
                />
                {tech.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
