import Link from "next/link";
import {SiteShell} from "@/components/layout/site-shell";
import {Hero} from "@/components/sections/hero";
import {ExperienceShowcase} from "@/components/sections/experience-showcase";
import {Work} from "@/components/sections/work";
import {Craft} from "@/components/sections/craft";
import {Contact} from "@/components/sections/contact";
import {Reveal} from "@/components/ui/reveal";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <section className="section" id="experience">
        <div className="wrap">
          <Reveal>
            <div className="section-head section-head-row">
              <div>
                <p className="eyebrow">Career</p>
                <h2>Experience showcase</h2>
                <p>
                  Five years across product engineering, enterprise platform
                  support, and community leadership.
                </p>
              </div>
              <Link href="/experience" className="btn btn-ghost">
                Full timeline
              </Link>
            </div>
          </Reveal>
          <ExperienceShowcase limit={3} />
        </div>
      </section>
      <Work />
      <Craft />
      <Contact />
    </SiteShell>
  );
}
