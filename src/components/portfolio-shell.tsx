"use client";

import {Header} from "@/components/layout/header";
import {Footer} from "@/components/layout/footer";
import {TopButton} from "@/components/layout/top-button";
import {Hero} from "@/components/sections/hero";
import {Work} from "@/components/sections/work";
import {Experience} from "@/components/sections/experience";
import {Craft} from "@/components/sections/craft";
import {Writing} from "@/components/sections/writing";
import {Contact} from "@/components/sections/contact";
import {ThemeProvider, useTheme} from "@/providers/theme-provider";

function Shell() {
  const theme = useTheme();

  return (
    <div
      className={`site-shell ${theme.isDark ? "dark-mode theme-dark" : "light-mode"}`}
      data-theme={theme.isDark ? "dark" : "light"}
    >
      <div className="site-grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Craft />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <TopButton />
    </div>
  );
}

export function PortfolioShell() {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}

export default PortfolioShell;
