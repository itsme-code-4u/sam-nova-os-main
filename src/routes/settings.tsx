import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  User,
  AudioWaveform,
  Brain,
  Heart,
  Shield,
  Palette,
  Plug,
  ChevronRight,
} from "lucide-react";
import { Shell } from "@/components/sam/Shell";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "SAM — System Preferences" },
      {
        name: "description",
        content:
          "Tune SAM's personality, voice, memory, privacy, and device integrations.",
      },
    ],
  }),
  component: SettingsPage,
});

const sections = [
  {
    title: "Intelligence",
    items: [
      { icon: User, label: "AI Personality", value: "Warm · candid" },
      { icon: AudioWaveform, label: "Voice", value: "Aurora · low" },
      { icon: Brain, label: "Memory Controls", value: "Adaptive" },
      { icon: Heart, label: "Companion", value: "Reflective mode" },
    ],
  },
  {
    title: "System",
    items: [
      { icon: Shield, label: "Privacy", value: "On-device" },
      { icon: Palette, label: "Appearance", value: "Aetheris Prime" },
      { icon: Plug, label: "Device Integrations", value: "3 linked" },
    ],
  },
] as const;

function SettingsPage() {
  return (
    <Shell status="Settings">
      <header className="mb-5">
        <p className="label-caps">Settings</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
          Tune SAM
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Personality, voice, memory — everything bends to you.
        </p>
      </header>

      {/* identity card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card mb-5 flex items-center gap-4 p-5"
      >
        <div
          className="grid h-14 w-14 place-items-center rounded-2xl"
          style={{ background: "var(--grad-orb)" }}
        >
          <span className="font-display text-xl font-bold text-[#05070a]">D</span>
        </div>
        <div className="flex-1">
          <p className="font-display text-lg font-semibold">Divyanshu</p>
          <p className="text-xs text-on-surface-variant">
            Neural ID · 7F3-AETH-90 · Paired 421 days
          </p>
        </div>
        <button className="rounded-full border border-cyan/40 bg-cyan/5 px-3 py-1.5 text-[12px] text-cyan">
          Manage
        </button>
      </motion.div>

      {/* personality intensity */}
      <div className="glass-card mb-5 p-5">
        <div className="flex items-center justify-between">
          <p className="label-caps !text-cyan">Personality blend</p>
          <span className="font-mono-data text-[11px] text-on-surface-variant">
            adaptive
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg">Warmth · Precision · Wit</h3>
        <div className="mt-4 space-y-3">
          {[
            { l: "Warmth", v: 72, c: "#00f2ff" },
            { l: "Precision", v: 86, c: "#dcb8ff" },
            { l: "Wit", v: 54, c: "#ffd700" },
          ].map((s) => (
            <div key={s.l} className="flex items-center gap-3">
              <span className="w-20 font-mono-data text-[11px] text-on-surface-variant">
                {s.l}
              </span>
              <div className="relative h-1.5 flex-1 rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.v}%` }}
                  transition={{ duration: 0.9 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${s.c}, ${s.c}88)`,
                    boxShadow: `0 0 10px ${s.c}55`,
                  }}
                />
                <span
                  className="absolute -top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2"
                  style={{
                    left: `${s.v}%`,
                    borderColor: s.c,
                    background: "#0c0e12",
                    boxShadow: `0 0 12px ${s.c}`,
                  }}
                />
              </div>
              <span className="w-8 text-right font-mono-data text-[11px]">
                {s.v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* sections */}
      {sections.map((sec) => (
        <section key={sec.title} className="mb-5">
          <p className="label-caps mb-2">{sec.title}</p>
          <ul className="glass-card divide-y divide-white/5 overflow-hidden">
            {sec.items.map((it) => {
              const Icon = it.icon;
              return (
                <li key={it.label}>
                  <button className="group flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03]">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] group-hover:border-cyan/40 group-hover:text-cyan">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px]">{it.label}</span>
                      <span className="block font-mono-data text-[11px] text-on-surface-variant">
                        {it.value}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-on-surface-variant" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <p className="mt-8 text-center font-mono-data text-[11px] text-on-surface-variant/60">
        SAM Neural OS · v2.50 · Aetheris Prime
      </p>
    </Shell>
  );
}
