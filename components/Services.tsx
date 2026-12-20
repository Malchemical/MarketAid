"use client";

import { useState } from "react";
import { services } from "@/lib/site";
import { ArrowRight, ServiceIcon } from "./Icons";

export const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] ?? services[0]!;

  return (
    <section className="dark" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="head r">
          <div>
            <p className="kicker">Services</p>
            <h2 id="services-title">
              Everything it takes to <span className="it">get found</span> and get chosen.
            </h2>
          </div>
          <p className="lead">Take one service or the whole stack. Every engagement starts with a free audit.</p>
        </div>
        <div className="svc">
          <ul className="svc-list r" role="tablist" aria-label="Services">
            {services.map((service, index) => (
              <li key={service.key}>
                <button
                  type="button"
                  role="tab"
                  id={`tab-${service.key}`}
                  aria-selected={index === activeIndex}
                  aria-controls="service-panel"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <i>{String(index + 1).padStart(2, "0")}</i>
                  <span>{service.title}</span>
                  <ArrowRight />
                </button>
              </li>
            ))}
          </ul>
          <div className="svc-panel r" id="service-panel" role="tabpanel" aria-labelledby={`tab-${active.key}`}>
            <div className="svc-panel-inner" key={active.key}>
              <ServiceIcon name={active.key} />
              <h3>{active.title}</h3>
              <p>{active.pitch}</p>
              <ul>
                {active.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
