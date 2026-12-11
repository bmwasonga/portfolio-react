import Link from "next/link";

type Action = {href: string; label: string; ghost?: boolean; external?: boolean};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  actions?: Action[];
};

export function PageHero({eyebrow, title, lede, actions}: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className="wrap page-hero-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-lede">{lede}</p>
        {actions?.length ? (
          <div className="actions">
            {actions.map((action) => {
              const className = `btn${action.ghost ? " btn-ghost" : ""}`;
              if (action.external) {
                return (
                  <a
                    key={action.href}
                    href={action.href}
                    className={className}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {action.label}
                  </a>
                );
              }
              return (
                <Link key={action.href} href={action.href} className={className}>
                  {action.label}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    </header>
  );
}
