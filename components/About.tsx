import { profile } from "@/lib/data";
import RevealWords from "./RevealWords";
import Flag from "./Flag";
import PhotoCard from "./PhotoCard";
import { dict, type Lang } from "@/lib/i18n";

export default function About({ lang }: { lang: Lang }) {
  const t = dict[lang].about;
  return (
    <section className="about wrap" id="about">
      <div className="section-head">
        <h2 className="section-head__title">
          <RevealWords text={t.title} />
        </h2>
      </div>
      <div className="about__grid">
        <PhotoCard lang={lang} />
        <div className="about__body">
          <p className="about__role" data-reveal style={{ "--i": 0 } as React.CSSProperties}>
            {profile.fullName} - {profile.role[lang]}
          </p>
          {profile.bio.map((para, i) => (
            <p key={para.en} data-reveal style={{ "--i": i + 1 } as React.CSSProperties}>
              {para[lang]}
            </p>
          ))}
          <div
            className="about__meta"
            data-reveal
            style={{ "--i": profile.bio.length + 1 } as React.CSSProperties}
          >
            <dl className="about__facts">
              {profile.facts.map((fact) => (
                <div key={fact.label.en}>
                  <dt>{fact.label[lang]}</dt>
                  <dd>
                    {fact.flag && <Flag country={fact.flag} className="about__flag" />}
                    {fact.value[lang]}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="about__social" role="list" aria-label={t.social}>
              {profile.socials.map((social, i) => {
                const icon = (
                  <span
                    className="about__social-icon"
                    style={
                      {
                        "--icon": `url("/social/${social.icon}.svg")`,
                      } as React.CSSProperties
                    }
                  />
                );
                return (
                  <li
                    key={social.label}
                    data-reveal="pop"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    {social.href ? (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                      >
                        {icon}
                      </a>
                    ) : (
                      <span
                        className="about__social-placeholder"
                        role="img"
                        aria-label={social.label}
                        title={social.label}
                      >
                        {icon}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
