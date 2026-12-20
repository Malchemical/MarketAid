import Image from "next/image";
import { caseStudy } from "@/lib/site";

export const Work = () => (
  <section className="work" id="work" aria-labelledby="work-title">
    <div className="wrap">
      <div className="head r">
        <div>
          <p className="kicker">Selected work</p>
          <h2 id="work-title">
            From <span className="it">“Button”</span> to booked.
          </h2>
        </div>
        <p className="lead">How we&apos;d rebuild a local business&apos;s website around the one thing it needs to do: bring in leads.</p>
      </div>

      <div className="showcase r">
        <div className="browser">
          <div className="browser-bar" aria-hidden="true">
            <i /><i /><i />
            <span>blackrosedevelopment.com</span>
          </div>
          <Image src={caseStudy.images.desktop.src} alt={caseStudy.images.desktop.alt} width={1440} height={900} sizes="(max-width: 1320px) 100vw, 1280px" />
        </div>
        <div className="phone">
          <Image src={caseStudy.images.mobile.src} alt={caseStudy.images.mobile.alt} width={780} height={1688} sizes="250px" />
        </div>
      </div>

      <div className="work-grid">
        <div className="r">
          <span className="tag">{caseStudy.label}</span>
          <h3>{caseStudy.client}</h3>
          <p className="lead" style={{ fontSize: 17 }}>{caseStudy.summary}</p>
          <div className="chips">
            {caseStudy.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <p className="disclaimer">Concept work: a redesign we built to show what&apos;s possible, not a paid engagement.</p>
        </div>
        <div className="r">
          <h4>What we found</h4>
          <ol>
            {caseStudy.found.map((item, index) => (
              <li key={item}>
                <i>{String(index + 1).padStart(2, "0")}</i>
                {item}
              </li>
            ))}
          </ol>
        </div>
        <div className="r">
          <h4>What we built</h4>
          <ol>
            {caseStudy.built.map((item, index) => (
              <li key={item}>
                <i>{String(index + 1).padStart(2, "0")}</i>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);
