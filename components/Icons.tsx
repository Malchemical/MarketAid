import type { ServiceKey } from "@/lib/site";

export const ArrowUpRight = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

export const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const LogoMark = () => (
  <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="currentColor" />
    <path d="M7 24V8h4l5 8 5-8h4v16h-4v-9l-5 8-5-8v9z" fill="var(--paper)" />
    <circle cx="26.5" cy="7.5" r="2.6" fill="var(--signal)" />
  </svg>
);

const paths: Record<ServiceKey, React.ReactNode> = {
  brand: (
    <>
      <circle cx="28" cy="28" r="18" />
      <path d="M28 10v36M10 28h36" strokeOpacity=".35" />
      <circle cx="28" cy="28" r="7" fill="currentColor" stroke="none" />
    </>
  ),
  web: (
    <>
      <rect x="7" y="11" width="42" height="32" rx="4" />
      <path d="M7 19h42M18 49h20M28 43v6" />
      <circle cx="13" cy="15" r="1" fill="currentColor" />
    </>
  ),
  ads: (
    <>
      <path d="M9 23v10l26 9V14L9 23Z" />
      <path d="M35 21a7 7 0 0 1 0 14M14 33l3 11h6l-2-9" />
    </>
  ),
  social: (
    <>
      <rect x="9" y="9" width="38" height="38" rx="11" />
      <circle cx="28" cy="28" r="9" />
      <circle cx="39" cy="17" r="1.5" fill="currentColor" />
    </>
  ),
  seo: (
    <>
      <circle cx="24" cy="24" r="13" />
      <path d="m34 34 12 12M18 26l4 4 8-9" />
    </>
  ),
};

export const ServiceIcon = ({ name }: { name: ServiceKey }) => (
  <svg className="icon" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {paths[name]}
  </svg>
);
