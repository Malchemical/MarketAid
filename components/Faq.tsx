import { faqs } from "@/lib/site";

export const Faq = () => (
  <section id="faq" style={{ paddingTop: 0 }} aria-labelledby="faq-title">
    <div className="wrap faq-grid">
      <div className="r">
        <p className="kicker">FAQ</p>
        <h2 id="faq-title" style={{ marginTop: 22 }}>
          Fair <span className="it">questions.</span>
        </h2>
      </div>
      <div className="faq r">
        {faqs.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
