import type { ReactNode } from "react";
import { ClientEffects } from "./ClientEffects";
import { SceneLoader } from "./SceneLoader";
import { Dock, type DockPage } from "./Dock";

/** Frame shared by the three pages: smooth scroll, the WebGL canvas, the dock. */
export function Shell({ page, children }: { page: DockPage; children: ReactNode }) {
  return (
    <div className="grain relative">
      <ClientEffects />
      <SceneLoader />
      <Dock page={page} />
      <main className="relative z-10">{children}</main>
    </div>
  );
}
