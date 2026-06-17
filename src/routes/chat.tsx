import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Send, Plus, Sparkles, Play, Volume2, Clock } from "lucide-react";
import { Shell } from "@/components/sam/Shell";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "SAM — Conversational Thread" },
      {
        name: "description",
        content:
          "Premium conversational interface with inline actions, response cards, and voice playback.",
      },
    ],
  }),
  component: ChatPage,
});

const thread = [
  {
    role: "user" as const,
    text: "What's the temperature of the launch bay right now?",
    time: "17:02",
  },
  {
    role: "sam" as const,
    text: "Launch bay is steady at 21.4°C, humidity 38%. Cryo unit B is venting in 6 minutes — I rerouted airflow to compensate.",
    time: "17:02",
    actions: ["Mute alerts", "Show graph", "Notify Orbital"],
  },
  {
    role: "user" as const,
    text: "Schedule the launch brief for 17:30.",
    time: "17:03",
  },
];

function ChatPage() {
  return (
    <Shell status="Thread active · context 14k">
      <header className="mb-5">
        <p className="label-caps">Thread · today</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
          Launch ops
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          SAM remembers 4 prior threads · weighted by relevance
        </p>
      </header>

      <div className="space-y-4">
        {thread.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
          >
            {m.role === "sam" ? (
              <div className="glass-card max-w-[88%] p-4">
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="grid h-6 w-6 place-items-center rounded-full"
                    style={{ background: "var(--grad-orb)" }}
                  >
                    <Sparkles className="h-3 w-3 text-[#05070a]" />
                  </span>
                  <span className="label-caps !text-cyan">SAM</span>
                  <span className="font-mono-data text-[10px] text-on-surface-variant">
                    {m.time}
                  </span>
                </div>
                <p className="text-[15px] leading-relaxed text-on-surface">{m.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.actions?.map((a) => (
                    <button key={a} className="holo-chip !py-1.5 !text-[12px]">
                      {a}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-3 border-t border-white/5 pt-3 text-on-surface-variant">
                  <button className="flex items-center gap-1.5 text-[11px] hover:text-cyan">
                    <Play className="h-3 w-3" /> Play
                  </button>
                  <button className="flex items-center gap-1.5 text-[11px] hover:text-cyan">
                    <Volume2 className="h-3 w-3" /> Voice
                  </button>
                  <span className="ml-auto flex items-center gap-1 text-[10px]">
                    <Clock className="h-3 w-3" /> 0.4s
                  </span>
                </div>
              </div>
            ) : (
              <div
                className="max-w-[80%] rounded-3xl rounded-br-md px-4 py-3"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,242,255,0.18), rgba(138,43,226,0.18))",
                  border: "1px solid rgba(0,242,255,0.25)",
                }}
              >
                <p className="text-[15px] leading-relaxed">{m.text}</p>
                <p className="mt-1 text-right font-mono-data text-[10px] text-on-surface-variant">
                  {m.time}
                </p>
              </div>
            )}
          </motion.div>
        ))}

        {/* response card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card overflow-hidden"
        >
          <div className="border-b border-white/5 px-4 py-3">
            <p className="label-caps !text-violet">Smart card · scheduled</p>
          </div>
          <div className="grid grid-cols-3 divide-x divide-white/5">
            <Stat label="When" value="17:30" />
            <Stat label="Duration" value="22m" />
            <Stat label="Attendees" value="6" />
          </div>
        </motion.div>
      </div>

      {/* composer */}
      <div className="sticky bottom-0 z-30 -mx-5 px-5 pb-4 pt-2" style={{ background: "linear-gradient(to top, rgba(5,7,10,0.98) 60%, transparent)" }}>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0c0e12]/85 px-2 py-2 backdrop-blur-2xl">
          <button className="grid h-10 w-10 place-items-center rounded-full text-on-surface-variant hover:text-cyan">
            <Plus className="h-5 w-5" />
          </button>
          <input
            placeholder="Speak or type to SAM…"
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-on-surface-variant"
          />
          <button
            className="grid h-10 w-10 place-items-center rounded-full glow-cyan"
            style={{ background: "var(--grad-orb)" }}
          >
            <Send className="h-4 w-4 text-[#05070a]" />
          </button>
        </div>
      </div>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-3 py-4 text-center">
      <p className="label-caps">{label}</p>
      <p className="mt-1 font-display text-xl font-semibold">{value}</p>
    </div>
  );
}
