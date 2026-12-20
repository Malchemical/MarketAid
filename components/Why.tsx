const points = [
  { n: "1", title: "One team, one plan", text: "No more juggling a web guy, an ads freelancer and a nephew who does Instagram. One plan, one point of contact." },
  { n: "2", title: "Measured in customers", text: "We track calls, forms and bookings back to the channel that brought them — and report it in plain English." },
  { n: "3", title: "You own everything", text: "Your domain, site, ad accounts and data stay in your name. No lock-in, no hostage-taking." },
] as const;

export const Why = () => (
  <section aria-labelledby="why-title">
    <div className="wrap">
      <div className="head r">
        <div>
          <p className="kicker">Why us</p>
          <h2 id="why-title">
            You don&apos;t need <span className="it">more</span> marketing. You need it connected.
          </h2>
        </div>
        <p className="lead">
          Most small businesses pay for pieces that don&apos;t talk to each other. We build the whole system — and
          make it pay for itself.
        </p>
      </div>
      <div className="why-grid">
        {points.map((point) => (
          <div className="r" key={point.n}>
            <b>{point.n}</b>
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
