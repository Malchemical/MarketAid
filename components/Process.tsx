import { processSteps } from "@/lib/site";

export const Process = () => (
  <section id="process" aria-labelledby="process-title">
    <div className="wrap">
      <div className="head r">
        <div>
          <p className="kicker">How it works</p>
          <h2 id="process-title">
            Live in weeks, <span className="it">better</span> every month.
          </h2>
        </div>
        <p className="lead">No six-month discovery phases. You&apos;ll see a plan in a week and real work soon after.</p>
      </div>
      <div className="steps">
        {processSteps.map((step, index) => (
          <div className="r" key={step.title}>
            <span className="dot">{index + 1}</span>
            <div>
              <small>{step.time}</small>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
