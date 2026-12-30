import { profile, projects, techIcon, type Project } from "@/lib/data";
import { dict, homePath, projectPath, type Lang } from "@/lib/i18n";
import { projectJsonLd } from "@/lib/seo";
import { readme } from "@/lib/readme";
import Header from "./Header";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import ScrollFx from "./ScrollFx";
import JsonLd from "./JsonLd";
import { K_PATHS } from "@/lib/kMark";

// Small stroked icons in the spirit of a code host's UI (16px grid).
const ICONS = {
  book: "M3 2.75h8.25c.97 0 1.75.78 1.75 1.75v8.75H4.75c-.97 0-1.75-.78-1.75-1.75V2.75Zm0 8.75c0-.97.78-1.75 1.75-1.75H13",
  folder: "M1.75 3.25h4.1l1.5 1.5h6.9v8H1.75v-9.5Z",
  file: "M3.75 1.75h5.5l3 3v9.5h-8.5V1.75Zm5.5 0v3h3",
  branch: "M4.75 3.5v9M4.75 12.5a1.5 1.5 0 1 0 0 .01M4.75 2a1.5 1.5 0 1 0 0 .01M11.25 4a1.5 1.5 0 1 0 0 .01M11.25 5.5c0 3-6.5 2.25-6.5 5.5",
  tag: "M2 2.75v4.5l6.5 6.5 5.25-5.25L7.25 2H2.75a.75.75 0 0 0-.75.75ZM5 5.25a.25.25 0 1 0 0 .01",
  stack: "M8 1.75 14.25 5 8 8.25 1.75 5 8 1.75ZM1.75 8 8 11.25 14.25 8M1.75 11 8 14.25 14.25 11",
  link: "M6.75 9.25l2.5-2.5M7.25 4.75l1-1a2.47 2.47 0 0 1 3.5 3.5l-1 1M8.75 11.25l-1 1a2.47 2.47 0 0 1-3.5-3.5l1-1",
  calendar: "M2.25 3.75h11.5v10H2.25v-10ZM2.25 6.75h11.5M5.25 2v3M10.75 2v3",
  user: "M8 7.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM2.75 14.25c0-2.9 2.35-4.75 5.25-4.75s5.25 1.85 5.25 4.75",
  back: "M14 8H2.5M6.5 3.75 2.25 8l4.25 4.25",
  external: "M6.25 2.75h-3.5v10.5h10.5v-3.5M9.25 2.75h4v4M13.25 2.75 7.5 8.5",
} as const;

// The K on an ink disc, drawn inline so it stays crisp at any size.
function LogoDisc({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 282 352">
        {K_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg className="repo-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={ICONS[name]} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// A project's page, laid out like a repository: name and actions, tabs, a file
// list that doubles as the table of contents, the preview and stack, the
// repository's own README word for word, and an About sidebar.
export default function ProjectPage({ lang, project }: { lang: Lang; project: Project }) {
  const t = dict[lang].project;
  const other: Lang = lang === "en" ? "id" : "en";
  const slug = project.slug;
  const others = projects.filter((p) => p.slug !== slug);
  const readmeHtml = readme(slug);
  const files = [
    { icon: "folder", name: "preview", href: "#preview", note: t.files.preview },
    { icon: "folder", name: "stack", href: "#stack", note: project.stack.join(", ") },
    { icon: "file", name: "README.md", href: "#readme", note: t.files.readme },
  ] as const;

  return (
    <>
      <a className="skip-link" href="#main">
        {dict[lang].skip}
      </a>
      <Header lang={lang} onHome={false} alternate={projectPath(other, slug)} />

      <main id="main" className="repo wrap">
        <div className="repo__head">
          <div className="repo__title">
            <a className="repo__owner" href={`${homePath[lang]}#work`}>
              <LogoDisc className="repo__owner-mark" />
              keyzerra
            </a>
            <span className="repo__slash" aria-hidden="true">/</span>
            <h1 className="repo__name">{project.title}</h1>
            <span className="repo__badge">{t.public}</span>
          </div>

          <div className="repo__actions">
            <a className="repo__action" href={`${homePath[lang]}#work`}>
              <Icon name="back" />
              {t.back}
            </a>
            {project.repo ? (
              <a
                className="repo__action repo__action--github"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="repo__gh" aria-hidden="true" />
                {t.github}
              </a>
            ) : (
              <span className="repo__action repo__action--github" aria-disabled="true">
                <span className="repo__gh" aria-hidden="true" />
                {t.noGithub}
              </span>
            )}
          </div>
        </div>

        <nav className="repo__tabs" aria-label={project.title}>
          <a href="#readme" aria-current="page">
            <Icon name="book" />
            {t.tabs.overview}
          </a>
          <a href="#preview">
            <Icon name="folder" />
            {t.tabs.preview}
          </a>
          <a href="#stack">
            <Icon name="stack" />
            {t.tabs.stack}
            <span className="repo__counter">{project.stack.length}</span>
          </a>
        </nav>

        <div className="repo__grid">
          <div className="repo__main">
            <div className="repo__toolbar">
              <span className="repo__chip">
                <Icon name="branch" />
                main
              </span>
              <span className="repo__stat">
                <Icon name="tag" />
                <strong>{project.year}</strong>
              </span>
              <span className="repo__stat">
                <Icon name="stack" />
                <strong>{project.stack.length}</strong> {t.tabs.stack.toLowerCase()}
              </span>
              {project.href ? (
                <a className="repo__primary" href={project.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="external" />
                  {t.live}
                </a>
              ) : project.download ? (
                <a className="repo__primary" href={project.download} target="_blank" rel="noopener noreferrer">
                  <Icon name="external" />
                  {t.download}
                </a>
              ) : (
                <span className="repo__primary" aria-disabled="true">
                  {t.notLive}
                </span>
              )}
            </div>

            <div className="repo__files">
              <div className="repo__commit">
                <LogoDisc className="repo__avatar" />
                <strong>{profile.fullName}</strong>
                <span className="repo__commit-msg">{project.role[lang]}</span>
                <span className="repo__commit-date">{project.year}</span>
              </div>
              <ul role="list">
                {files.map((f, i) => (
                  <li key={f.name} style={{ "--n": i + 1 } as React.CSSProperties}>
                    <a href={f.href}>
                      <Icon name={f.icon} />
                      <span className="repo__file-name">{f.name}</span>
                    </a>
                    <span className="repo__file-note">{f.note}</span>
                    <span className="repo__file-date">{project.year}</span>
                  </li>
                ))}
              </ul>
            </div>

            <section id="preview" className="repo__readme" data-reveal>
              <header className="repo__readme-head">
                <Icon name="folder" />
                preview
              </header>
              <div className="repo__box-body">
                <figure className="repo__shot" data-reveal>
                  <span className="repo__shot-frame">
                    {project.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={project.image} alt={t.preview(project.title)} width={1280} height={800} />
                    ) : (
                      <span className="work-thumb__empty" aria-hidden="true">
                        <span className="work-thumb__mark" />
                      </span>
                    )}
                  </span>
                </figure>
              </div>
            </section>

            <section id="stack" className="repo__readme" data-reveal>
              <header className="repo__readme-head">
                <Icon name="stack" />
                {t.stack}
              </header>
              <div className="repo__box-body">
                <ul className="repo__stack" role="list" data-reveal>
                  {project.stack.map((tech, i) => (
                    <li key={tech} style={{ "--n": i } as React.CSSProperties}>
                      {/* only tools with an icon in public/tech get one; the rest show a dot */}
                      {techIcon[tech] ? (
                        <span
                          className="repo__tech-icon"
                          style={{ "--icon": `url("/tech/${techIcon[tech]}.svg")` } as React.CSSProperties}
                          aria-hidden="true"
                        />
                      ) : (
                        <span className="repo__tech-dot" aria-hidden="true" />
                      )}
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <article id="readme" className="repo__readme" data-reveal>
              <header className="repo__readme-head">
                <Icon name="book" />
                README
              </header>
              {readmeHtml ? (
                // the repository's README as GitHub renders it (already sanitised by GitHub)
                <div className="repo__readme-body markdown-body" dangerouslySetInnerHTML={{ __html: readmeHtml }} />
              ) : (
                <div className="repo__readme-body">
                  <h2 className="repo__readme-title">{project.title}</h2>
                  <p className="repo__lede">{project.summary[lang]}</p>
                </div>
              )}
            </article>
          </div>

          <aside className="repo__side">
            <section>
              <h2>{t.about}</h2>
              <p className="repo__summary">{project.summary[lang]}</p>
              {project.href && (
                <a className="repo__site" href={project.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="link" />
                  {project.href.replace(/^https?:\/\/|\/$/g, "")}
                </a>
              )}
              <ul className="repo__topics" role="list">
                {project.stack.map((tech, i) => (
                  <li key={tech} style={{ "--n": i } as React.CSSProperties}>
                    {tech.toLowerCase().replace(/\W+/g, "")}
                  </li>
                ))}
              </ul>
              <ul className="repo__meta" role="list">
                <li>
                  <Icon name="book" />
                  <a href="#readme">Readme</a>
                </li>
                <li>
                  <Icon name="calendar" />
                  {t.year} {project.year}
                </li>
                <li>
                  <Icon name="user" />
                  {project.role[lang]}
                </li>
              </ul>
            </section>

            <section>
              <h2>{t.builtBy}</h2>
              <a className="repo__author" href={`${homePath[lang]}#about`}>
                <LogoDisc className="repo__avatar repo__avatar--lg" />
                <span>
                  <strong>{profile.fullName}</strong>
                  <span>Keyzerra</span>
                </span>
              </a>
            </section>

            <section>
              <h2>{t.languages}</h2>
              <span className="repo__langbar" aria-hidden="true">
                {project.languages.map((l, i) => (
                  <span
                    key={l.name}
                    style={{ width: `${l.percent}%`, "--c": `var(--lang-${i})`, "--n": i } as React.CSSProperties}
                  />
                ))}
              </span>
              <ul className="repo__langs" role="list">
                {project.languages.map((l, i) => (
                  <li key={l.name} style={{ "--c": `var(--lang-${i})`, "--n": i } as React.CSSProperties}>
                    <strong>{l.name}</strong> {l.percent}%
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        {others.length > 0 && (
          <section className="repo__more" aria-labelledby="repo-more">
            <h2 id="repo-more">{t.more}</h2>
            <ul role="list">
              {others.map((p, i) => (
                <li key={p.slug} data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <a href={projectPath(lang, p.slug)}>
                    <span className="repo__more-name">
                      <Icon name="book" />
                      {p.title}
                      <span className="repo__badge">{t.public}</span>
                    </span>
                    <span className="repo__more-summary">{p.summary[lang]}</span>
                    <span className="repo__more-meta">
                      <span style={{ "--c": "var(--lang-0)" } as React.CSSProperties}>
                        {p.languages[0]?.name}
                      </span>
                      <span>{p.year}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {/* same wavy-edged zone and bottom water as the home page footer */}
      <div className="contact-zone">
        <span className="contact-zone__water" aria-hidden="true" />
        <Footer lang={lang} />
      </div>
      <BackToTop lang={lang} />
      <ScrollFx />
      <JsonLd data={projectJsonLd(lang, project)} />
    </>
  );
}
