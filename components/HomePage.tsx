import { dict, type Lang } from "@/lib/i18n";
import Header from "./Header";
import Hero from "./Hero";
import TechMarquee from "./TechMarquee";
import TechMastery from "./TechMastery";
import Work from "./Work";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import ScrollFx from "./ScrollFx";
import JsonLd from "./JsonLd";
import { jsonLd } from "@/lib/seo";

function Divider() {
  return (
    <div className="section-rule" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} data-reveal="pop" style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <a className="skip-link" href="#main">
        {dict[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <Divider />
        <div className="grid-zone">
          <About lang={lang} />
          <Divider />
          <TechMastery lang={lang} />
          <Divider />
          <Work lang={lang} />
          <TechMarquee lang={lang} />
        </div>
      </main>
      <div className="contact-zone">
        {/* two faint water layers along the bottom, echoing the wavy top edge */}
        <span className="contact-zone__water" aria-hidden="true" />
        <Contact lang={lang} />
        <Footer lang={lang} />
      </div>
      <BackToTop lang={lang} />
      <ScrollFx />
      <JsonLd data={jsonLd(lang)} />
    </>
  );
}
