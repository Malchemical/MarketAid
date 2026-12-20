import { plans } from "@/lib/site";
import { ArrowRight } from "./Icons";

export const Pricing = () => (
  <section id="pricing" style={{ paddingTop: 0 }} aria-labelledby="pricing-title">
    <div className="wrap">
      <div className="head r">
        <div>
          <p className="kicker">Pricing</p>
          <h2 id="pricing-title">
            Clear prices. <span className="it">No</span> surprises.
          </h2>
        </div>
        <p className="lead">Pick a starting point. We&apos;ll tailor the details after your audit, and quote it in writing.</p>
      </div>
      <div className="plans">
        {plans.map((plan) => (
          <article className={`plan r${plan.featured ? " featured" : ""}`} key={plan.name}>
            <div className="plan-top">
              <h3>{plan.name}</h3>
              {plan.featured && <span className="pop">Most popular</span>}
            </div>
            <div className="price">
              <b>{plan.price}</b>
              <span>{plan.cadence}</span>
            </div>
            <p className="plan-note">{plan.note}</p>
            <p className="blurb">{plan.blurb}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a href="#audit" data-plan={plan.name} className={`btn ${plan.featured ? "btn-signal" : "btn-ink"}`}>
              {plan.cta} <ArrowRight />
            </a>
          </article>
        ))}
      </div>
      <p className="plans-note">Need just one thing — a logo, a site, an ad campaign? We do single projects too. Ask in the audit form.</p>
    </div>
  </section>
);
