import { Link, useRouterState } from "@tanstack/react-router";
import { AudioLines, MessageSquareText, Sparkles, Brain, Settings } from "lucide-react";
import { motion } from "framer-motion";

type NavItem = {
  to: "/" | "/chat" | "/companion" | "/memory" | "/settings";
  icon: typeof AudioLines;
  label: string;
  center?: boolean;
};

const items: readonly NavItem[] = [
  { to: "/", icon: AudioLines, label: "Voice" },
  { to: "/chat", icon: MessageSquareText, label: "Chat" },
  { to: "/companion", icon: Sparkles, label: "SAM", center: true },
  { to: "/memory", icon: Brain, label: "Memory" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

/**
 * Sticky bottom navigation bar — lives inside the phone shell container,
 * so it never bleeds outside the max-w-md column.
 */
export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      className="shrink-0"
      style={{
        background:
          "linear-gradient(to top, rgba(5,7,10,0.98) 60%, rgba(5,7,10,0.0))",
        paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 1.25rem))",
        paddingTop: "0.5rem",
        paddingLeft: "1.25rem",
        paddingRight: "1.25rem",
      }}
    >
      <motion.ul
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 180, damping: 22 }}
        className="glass-card flex items-center justify-between gap-1 px-3 py-2.5"
        style={{ borderRadius: 28 }}
      >
        {items.map((it) => {
          const active = it.to === "/" ? pathname === "/" : pathname.startsWith(it.to);
          const Icon = it.icon;

          if (it.center) {
            return (
              <li key={it.to} className="-mt-7">
                <Link
                  to={it.to}
                  aria-label={it.label}
                  className="group relative grid h-14 w-14 place-items-center rounded-full"
                >
                  <span
                    className="absolute inset-0 rounded-full opacity-90 transition-opacity group-hover:opacity-100"
                    style={{ background: "var(--grad-orb)" }}
                  />
                  <span
                    className="absolute -inset-1 rounded-full opacity-60 blur-md"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(0,242,255,0.7), transparent 60%)",
                    }}
                  />
                  <Icon className="relative h-6 w-6 text-[#05070a]" strokeWidth={2.4} />
                </Link>
              </li>
            );
          }

          return (
            <li key={it.to} className="flex-1">
              <Link
                to={it.to}
                aria-label={it.label}
                className="group relative flex flex-col items-center gap-1 rounded-2xl py-2"
              >
                <Icon
                  className={
                    "h-5 w-5 transition-colors " +
                    (active
                      ? "text-cyan"
                      : "text-on-surface-variant group-hover:text-on-surface")
                  }
                />
                <span
                  className={
                    "text-[10px] tracking-wider transition-colors " +
                    (active ? "text-cyan" : "text-on-surface-variant/70")
                  }
                >
                  {it.label}
                </span>
                {active && (
                  <motion.span
                    layoutId="bottom-nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </motion.ul>
    </nav>
  );
}
