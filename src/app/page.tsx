import {Header} from "@/components/layout/header";
import {Footer} from "@/components/layout/footer";
import {Hero} from "@/components/sections/hero";
import {Work} from "@/components/sections/work";
import {Experience} from "@/components/sections/experience";
import {Craft} from "@/components/sections/craft";
import {Writing} from "@/components/sections/writing";
import {Contact} from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="shell">
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Craft />
        <Writing />
        <Contact />
      </main>
      <div className="wrap">
        <Footer />
      </div>
    </div>
  );
}
