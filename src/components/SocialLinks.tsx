type SocialLinksProps = {
  ariaLabel: string;
  variant?: "light" | "dark";
};

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marc-noguera-antelo/" },
  { label: "GitHub", href: "https://github.com/marcnaa" },
  { label: "Email", href: "mailto:marc.noguera@nemeda.io" },
  { label: "Instagram", href: "https://www.instagram.com/maaarcna/" },
];

export function SocialLinks({ ariaLabel, variant = "light" }: SocialLinksProps) {
  return (
    <nav className={`social-links social-links--${variant}`} aria-label={ariaLabel}>
      {links.map((link) => (
        <a href={link.href} rel="me" key={link.label}>
          <span>{link.label}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5.2 3.2h7.6v7.6" />
            <path d="M12.4 3.6 3.2 12.8" />
          </svg>
        </a>
      ))}
    </nav>
  );
}
