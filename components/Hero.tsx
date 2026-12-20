import { brand, marquee } from "@/lib/site";
import { ArrowRight } from "./Icons";

const BADGE_TEXT = "Brand · Web · Ads · Social · SEO · ";

export const Hero = () => (
  <>
    <section className="hero" aria-labelledby="hero-title">
      <svg className="hero-badge" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" />
        </defs>
        <text>
          <textPath href="#badge-circle">{BADGE_TEXT + BADGE_TEXT}</textPath>
        </text>
        <circle cx="60" cy="60" r="20" fill="#ff4d1a" />
        <path d="M52 68 68 52M56 52h12v12" stroke="#fff" strokeWidth="2.4" fill="none" />
      </svg>
      <div className="wrap">
        <p className="kicker fade">{brand.city} · Full-service marketing</p>
        <h1 id="hero-title">
          <span className="line-in"><span>Marketing that</span></span>
          <span className="line-in"><span>makes the phone</span></span>
          <span className="line-in"><span><span className="it">ring.</span></span></span>
        </h1>
        <div className="hero-foot fade">
          <p className="lead">
            Brand, website, ads, social and search — built and run by one team, so every dollar points the same
            direction: more of the right customers.
          </p>
          <div className="hero-ctas">
            <a href="#audit" className="btn btn-signal">
              Get a free audit <ArrowRight />
            </a>
            <a href="#pricing" className="btn btn-line">
              See pricing
            </a>
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  </>
);
