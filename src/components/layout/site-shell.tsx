import type {ReactNode} from "react";
import {Header} from "@/components/layout/header";
import {Footer} from "@/components/layout/footer";

export function SiteShell({children}: {children: ReactNode}) {
  return (
    <div className="shell">
      <Header />
      <main>{children}</main>
      <div className="wrap">
        <Footer />
      </div>
    </div>
  );
}
