import { useEffect, useState } from "react";
import { Menu, Signal, Wifi, BatteryFull } from "lucide-react";

interface TopBarProps {
  onMenu: () => void;
  status?: string;
}

/**
 * Phone-style status bar + app header.
 * Positioned sticky at the top of the phone shell column —
 * never bleeds outside the max-w-md container.
 */
export function TopBar({ onMenu, status = "Online · Neural link stable" }: TopBarProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 shrink-0 px-5"
      style={{
        paddingTop: "max(1rem, env(safe-area-inset-top, 1rem))",
        paddingBottom: "0.75rem",
        background:
          "linear-gradient(to bottom, rgba(5,7,10,0.95) 60%, rgba(5,7,10,0.0))",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      {/* Faux phone system tray */}
      <div className="mb-2 flex items-center justify-between font-mono-data text-[11px] text-on-surface-variant">
        <span>{time || "—"}</span>
        <div className="flex items-center gap-1.5">
          <Signal className="h-3 w-3" />
          <Wifi className="h-3 w-3" />
          <BatteryFull className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Nav row */}
      <div className="flex items-center justify-between">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors hover:bg-white/[0.06]"
        >
          <Menu className="h-5 w-5 text-on-surface" />
        </button>

        {/* Status pill */}
        <div className="flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1.5 backdrop-blur-xl">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          <span className="label-caps !text-on-surface">{status}</span>
        </div>

        {/* Spacer keeps status pill centred */}
        <div className="h-11 w-11" />
      </div>
    </header>
  );
}
