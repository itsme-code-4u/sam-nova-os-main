import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  X,
  AudioLines,
  MessageSquareText,
  Sparkles,
  Brain,
  Settings as SettingsIcon,
  Shield,
  Cpu,
} from "lucide-react";

interface SystemMenuProps {
  open: boolean;
  onClose: () => void;
}

const nav = [
  { to: "/", label: "Voice Core", desc: "Listening interface", icon: AudioLines },
  { to: "/chat", label: "Chat", desc: "Conversational thread", icon: MessageSquareText },
  { to: "/companion", label: "Companion", desc: "Your AI partner", icon: Sparkles },
  { to: "/memory", label: "Memory", desc: "Neural graph", icon: Brain },
  { to: "/settings", label: "Settings", desc: "System preferences", icon: SettingsIcon },
] as const;

export function SystemMenu({ open, onClose }: SystemMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xl"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            className="fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col"
          >
            <div
              className="glass-card relative m-3 flex h-[calc(100vh-1.5rem)] flex-col overflow-hidden p-5"
              style={{ borderRadius: 28 }}
            >
              {/* header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="grid h-10 w-10 place-items-center rounded-full"
                    style={{ background: "var(--grad-orb)" }}
                  >
                    <Cpu className="h-5 w-5 text-[#05070a]" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold leading-none">
                      SAM
                    </p>
                    <p className="label-caps mt-1">Neural OS · v2.50</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-colors hover:bg-white/[0.08]"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <hr className="divider-light my-5" />

              {/* nav */}
              <ul className="flex flex-col gap-1.5">
                {nav.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={item.to}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.08 + i * 0.05 }}
                    >
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className="group flex items-center gap-4 rounded-2xl border border-transparent px-3 py-3 transition-all hover:border-cyan/20 hover:bg-cyan/5"
                      >
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition-colors group-hover:border-cyan/40 group-hover:bg-cyan/10">
                          <Icon className="h-5 w-5 text-on-surface group-hover:text-cyan" />
                        </span>
                        <span className="flex-1">
                          <span className="block font-display text-base font-medium">
                            {item.label}
                          </span>
                          <span className="block text-xs text-on-surface-variant">
                            {item.desc}
                          </span>
                        </span>
                        <span className="font-mono-data text-[10px] text-on-surface-variant/60">
                          ↗
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="flex-1" />

              {/* footer */}
              <div className="glass-card mt-5 p-4" style={{ borderRadius: 20 }}>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-cyan" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">End-to-end private</p>
                    <p className="text-xs text-on-surface-variant">
                      On-device neural processing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
