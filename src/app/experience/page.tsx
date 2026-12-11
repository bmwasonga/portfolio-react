import type {Metadata} from "next";
import {SiteShell} from "@/components/layout/site-shell";
import {PageHero} from "@/components/sections/page-hero";
import {ExperienceShowcase} from "@/components/sections/experience-showcase";
import {site} from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Five-year experience showcase for Ben Wasonga — Senior Frontend Engineer across SilverBirch, Storyblok, ReactDevsKe, and earlier product roles.",
  alternates: {canonical: "https://wasonga.me/experience"},
};

export default function ExperiencePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="5 years · Nairobi"
        title="Experience showcase"
        lede="A role-by-role look at product delivery, enterprise CMS support, community leadership, and the systems work behind them."
        actions={[
          {href: site.resume, label: "Resume", ghost: true, external: true},
          {href: "/work", label: "Selected work"},
        ]}
      />
      <section className="section section-tight-top">
        <div className="wrap">
          <ExperienceShowcase />
        </div>
      </section>
    </SiteShell>
  );
}
