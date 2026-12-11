import {Header} from "@/components/layout/header";
import {Footer} from "@/components/layout/footer";
import {Hero} from "@/components/sections/hero";
import {Experience} from "@/components/sections/experience";
import {Work} from "@/components/sections/work";
import {Craft} from "@/components/sections/craft";
import {Contact} from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="shell">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Work />
        <Craft />
        <Contact />
      </main>
      <div className="wrap">
        <Footer />
      </div>
    </div>
  );
}
