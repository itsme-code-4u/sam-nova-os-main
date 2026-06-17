import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Smile, BookOpen, TrendingUp, Flame } from "lucide-react";
import { Shell } from "@/components/sam/Shell";
import { Orb } from "@/components/sam/Orb";

export const Route = createFileRoute("/companion")({
  head: () => ({
    meta: [
      { title: "SAM — Your Companion" },
      {
        name: "description",
        content:
          "Emotional state, conversation insights, and shared growth — SAM as a partner, not a chatbot.",
      },
    ],
  }),
  component: CompanionPage,
});

const moods = [
  { label: "Calm", value: 78, color: "#00f2ff" },
  { label: "Focus", value: 64, color: "#dcb8ff" },
  { label: "Energy", value: 52, color: "#ffd700" },
];

const timeline = [
  { date: "Today", title: "Reflected on launch nerves", tag: "Emotional" },
  { date: "Yesterday", title: "Finished re-reading Borges", tag: "Curiosity" },
  { date: "3 days ago", title: "Started morning walks again", tag: "Habit" },
  { date: "Last week", title: "Resolved tension with Mira", tag: "Connection" },
];

function CompanionPage() {
  return (
    <Shell status="Companion · attuned">
      <header className="mb-5">
        <p className="label-caps">Companion</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
          We've been
          <br />
          <span className="bg-gradient-to-r from-violet-soft to-cyan bg-clip-text text-transparent">
            together 421 days.
          </span>
        </h1>
      </header>

      {/* presence orb + state */}
      <div className="glass-card relative mb-5 overflow-hidden p-5">
        <div className="flex items-center gap-5">
          <div className="-my-2">
            <Orb size={120} state="thinking" />
          </div>
          <div className="flex-1">
            <p className="label-caps !text-violet">Present</p>
            <p className="mt-1 font-display text-lg font-medium">
              Reflective, warm
            </p>
            <p className="mt-1 text-xs text-on-surface-variant">
              SAM senses a steady rhythm in your day. Holding space.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {moods.map((m) => (
            <div key={m.label}>
              <p className="label-caps">{m.label}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${m.value}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${m.color}, ${m.color}88)`,
                    boxShadow: `0 0 12px ${m.color}55`,
                  }}
                />
              </div>
              <p className="mt-1 font-mono-data text-[11px] text-on-surface-variant">
                {m.value}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* growth metrics */}
      <div className="mb-5 grid grid-cols-2 gap-3">
        <Metric icon={<Flame />} label="Streak" value="42" sub="days reflecting" accent="#ffd700" />
        <Metric icon={<TrendingUp />} label="Growth" value="+18%" sub="vs last month" accent="#00f2ff" />
        <Metric icon={<Heart />} label="Bonds" value="7" sub="active circles" accent="#8a2be2" />
        <Metric icon={<BookOpen />} label="Notes" value="312" sub="kept by SAM" accent="#dcb8ff" />
      </div>

      {/* relationship timeline */}
      <section className="mb-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="label-caps">Relationship timeline</p>
          <span className="font-mono-data text-[11px] text-on-surface-variant">
            Curated
          </span>
        </div>

        <div className="glass-card divide-y divide-white/5 overflow-hidden">
          {timeline.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3 px-4 py-3.5"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-cyan/30 bg-cyan/5">
                <Smile className="h-3.5 w-3.5 text-cyan" />
              </span>
              <div className="flex-1">
                <p className="text-[14px]">{t.title}</p>
                <p className="font-mono-data text-[11px] text-on-surface-variant">
                  {t.date} · {t.tag}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function Metric({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  accent: string;
}) {
  return (
    <div className="glass-card glass-card-hover p-4">
      <div className="flex items-center justify-between">
        <span className="label-caps">{label}</span>
        <span style={{ color: accent }}>{icon}</span>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold">{value}</p>
      <p className="text-xs text-on-surface-variant">{sub}</p>
    </div>
  );
}
