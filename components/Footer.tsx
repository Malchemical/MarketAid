import { brand, navLinks } from "@/lib/site";

export const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-word" aria-hidden="true">
        {brand.short}
      </div>
      <div className="footer-row">
        <span>
          © {new Date().getFullYear()} {brand.name} · {brand.city}
        </span>
        <nav aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </nav>
      </div>
    </div>
  </footer>
);
