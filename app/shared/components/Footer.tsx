import { Link } from "react-router";
import { cn } from "~/shared/lib/utils";
import AppLogo from "./AppLogo";

interface FooterLink {
  name: string;
  to: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  description?: string;
  sections?: FooterSection[];
  copyright?: string;
  legalLinks?: FooterLink[];
  className?: string;
}

const defaultProps: FooterProps = {
  description: "Finely crafted blocks built with Shadcn UI.",
  sections: [
    {
      title: "Product",
      links: [
        { name: "Overview", to: "#" },
        { name: "Pricing", to: "#" },
        { name: "Marketplace", to: "#" },
        { name: "Features", to: "#" },
        { name: "Integrations", to: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", to: "#" },
        { name: "Team", to: "#" },
        { name: "Blog", to: "#" },
        { name: "Careers", to: "#" },
        { name: "Contact", to: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help center", to: "#" },
        { name: "Documentation", to: "#" },
        { name: "Status", to: "#" },
        { name: "Community", to: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Guides", to: "#" },
        { name: "Templates", to: "#" },
        { name: "Sales", to: "#" },
        { name: "Advertise", to: "#" },
      ],
    },
  ],
  copyright: "© 2026 Infinity. All rights reserved.",
  legalLinks: [
    { name: "Terms and Conditions", to: "#" },
    { name: "Privacy Policy", to: "#" },
  ],
};

const MAX_SECTIONS = 4;

const Footer = (props: FooterProps) => {
  const { description, sections, copyright, legalLinks, className } = {
    ...defaultProps,
    ...props,
  };

  const visibleSections = (sections ?? []).slice(0, MAX_SECTIONS);

  return (
    <section className={cn("py-8 px-4", className)}>
      <div className="container mx-auto">
        <footer>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
            <div className="col-span-2 mb-8 lg:mb-0">
              <div className="flex items-center lg:justify-start">
                <AppLogo />
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">
                {description}
              </p>
            </div>
            {visibleSections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 text-sm font-semibold tracking-tight">
                  {section.title}
                </h3>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="font-medium hover:text-primary"
                    >
                      <Link to={link.to}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs font-medium text-muted-foreground md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {legalLinks?.map((link, linkIdx) => (
                <li key={linkIdx} className="underline hover:text-primary">
                  <Link to={link.to}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Footer;
