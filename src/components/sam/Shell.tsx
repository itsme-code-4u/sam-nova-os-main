import { useState, type ReactNode } from "react";
import { NeuralBackground } from "./NeuralBackground";
import { TopBar } from "./TopBar";
import { SystemMenu } from "./SystemMenu";
import { BottomNav } from "./BottomNav";

interface ShellProps {
  children: ReactNode;
  status?: string;
  /**
   * Pass true on screens that manage their own bottom area (e.g. voice home
   * with MicDock). Hides BottomNav and renders children in a flex column so
   * sticky/flex-end children (like MicDock) sit at the bottom of the column.
   */
  hidNav?: boolean;
}

/** App shell — used inside every route's component. */
export function Shell({ children, status, hidNav = false }: ShellProps) {
  const [menu, setMenu] = useState(false);
  return (
    /*
     * Outer wrapper: fills the viewport exactly, dark bg, centres the phone
     * column on wide screens. overflow-hidden kills both scrollbars.
     */
    <div className="flex h-[100dvh] justify-center overflow-hidden" style={{ background: "#05070a" }}>
      <div
        id="phone-shell"
        className="relative flex w-full max-w-md flex-col overflow-hidden"
        style={{ height: "100dvh" }}
      >
        <NeuralBackground />
        <TopBar onMenu={() => setMenu(true)} status={status} />
        <SystemMenu open={menu} onClose={() => setMenu(false)} />

        {hidNav ? (
          /*
           * Voice screen: flex column so the MicDock child naturally pushes
           * to the bottom. The scrollable section is the first child.
           */
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 py-4 scrollbar-hide">
              {/* Render all children except the last (MicDock) in the scroll area */}
              {Array.isArray(children)
                ? (children as ReactNode[]).slice(0, -1)
                : children}
            </div>
            {/* Last child (MicDock) is anchored to the bottom */}
            {Array.isArray(children) && (children as ReactNode[]).at(-1)}
          </div>
        ) : (
          <>
            {/* Standard scrollable content */}
            <main className="flex-1 overflow-y-auto overflow-x-hidden px-5 py-4 scrollbar-hide">
              {children}
            </main>
            <BottomNav />
          </>
        )}
      </div>
    </div>
  );
}
