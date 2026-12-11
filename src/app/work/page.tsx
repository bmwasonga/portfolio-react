import type {Metadata} from "next";
import {SiteShell} from "@/components/layout/site-shell";
import {PageHero} from "@/components/sections/page-hero";
import {Work} from "@/components/sections/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected production work by Ben Wasonga — Gonasi product frontend and ReactDevsKe community platform.",
  alternates: {canonical: "https://wasonga.me/work"},
};

export default function WorkPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Impact"
        title="Selected work"
        lede="Production and community platforms that show how the experience translates into shipped interfaces."
        actions={[
          {href: "/experience", label: "Experience"},
          {href: "/#contact", label: "Contact", ghost: true},
        ]}
      />
      <Work bare />
    </SiteShell>
  );
}
