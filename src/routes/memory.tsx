import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { Shell } from "@/components/sam/Shell";

export const Route = createFileRoute("/memory")({
  head: () => ({
    meta: [
      { title: "SAM — Neural Memory" },
      {
        name: "description",
        content:
          "Explore your memories as a living neural graph — people, ideas, moments connected.",
      },
    ],
  }),
  component: MemoryPage,
});

interface Node {
  id: string;
  x: number;
  y: number;
  r: number;
  label: string;
  cluster: "people" | "ideas" | "places" | "moments";
}

const nodes: Node[] = [
  { id: "n1", x: 50, y: 50, r: 14, label: "You", cluster: "people" },
  { id: "n2", x: 22, y: 28, r: 8, label: "Mira", cluster: "people" },
  { id: "n3", x: 78, y: 30, r: 7, label: "Aria", cluster: "people" },
  { id: "n4", x: 78, y: 72, r: 6, label: "Orbital", cluster: "people" },
  { id: "n5", x: 18, y: 70, r: 9, label: "Launch", cluster: "moments" },
  { id: "n6", x: 38, y: 84, r: 6, label: "Walks", cluster: "moments" },
  { id: "n7", x: 62, y: 12, r: 6, label: "Borges", cluster: "ideas" },
  { id: "n8", x: 40, y: 22, r: 5, label: "Cryo", cluster: "ideas" },
  { id: "n9", x: 60, y: 80, r: 5, label: "Studio 4", cluster: "places" },
];

const edges: [string, string][] = [
  ["n1", "n2"], ["n1", "n3"], ["n1", "n4"],
  ["n1", "n5"], ["n1", "n6"], ["n1", "n7"],
  ["n2", "n7"], ["n3", "n4"], ["n4", "n9"],
  ["n5", "n9"], ["n6", "n1"], ["n8", "n4"],
];

const clusterColor: Record<Node["cluster"], string> = {
  people: "#00f2ff",
  ideas: "#dcb8ff",
  places: "#ffd700",
  moments: "#74f5ff",
};

function MemoryPage() {
  return (
    <Shell status="Memory · 14,820 nodes">
      <header className="mb-5">
        <p className="label-caps">Memory</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
          Your neural graph
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Tap a node — SAM will surface the thread.
        </p>
      </header>

      {/* search */}
      <div className="mb-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-xl">
        <Search className="h-4 w-4 text-on-surface-variant" />
        <input
          placeholder="Search memories, people, ideas…"
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-on-surface-variant"
        />
        <Filter className="h-4 w-4 text-on-surface-variant" />
      </div>

      {/* graph */}
      <div className="glass-card relative mb-5 aspect-square overflow-hidden p-2">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <radialGradient id="nodeGlow">
              <stop offset="0%" stopColor="rgba(0,242,255,0.5)" />
              <stop offset="100%" stopColor="rgba(0,242,255,0)" />
            </radialGradient>
          </defs>

          {/* edges */}
          {edges.map(([a, b], i) => {
            const na = nodes.find((n) => n.id === a)!;
            const nb = nodes.find((n) => n.id === b)!;
            return (
              <motion.line
                key={i}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke="rgba(0,242,255,0.25)"
                strokeWidth={0.3}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.05 * i }}
              />
            );
          })}

          {/* nodes */}
          {nodes.map((n, i) => (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 220 }}
            >
              <circle cx={n.x} cy={n.y} r={n.r + 4} fill="url(#nodeGlow)" />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r / 3 + 1.4}
                fill={clusterColor[n.cluster]}
                opacity={0.95}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r / 3 + 1.4}
                fill="none"
                stroke={clusterColor[n.cluster]}
                strokeOpacity={0.5}
                strokeWidth={0.3}
              />
              <text
                x={n.x}
                y={n.y + n.r / 2 + 3.5}
                textAnchor="middle"
                fill="#e1e2e7"
                fontSize="2.4"
                fontFamily="Geist Mono, monospace"
                opacity={0.85}
              >
                {n.label}
              </text>
            </motion.g>
          ))}
        </svg>

        {/* center pulse */}
        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,242,255,0.45), transparent 70%)",
          }}
        />
      </div>

      {/* clusters */}
      <div className="mb-4 grid grid-cols-4 gap-2">
        {(Object.keys(clusterColor) as Node["cluster"][]).map((k) => (
          <div key={k} className="glass-card flex flex-col items-center gap-1 p-3">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: clusterColor[k], boxShadow: `0 0 8px ${clusterColor[k]}` }}
            />
            <p className="label-caps !text-[10px]">{k}</p>
          </div>
        ))}
      </div>

      {/* recent threads */}
      <section>
        <p className="label-caps mb-2">Recent threads</p>
        <ul className="glass-card divide-y divide-white/5">
          {[
            { t: "Launch · Cryo unit B venting", d: "2 minutes ago" },
            { t: "Mira · planning the trip", d: "Yesterday · 21:14" },
            { t: "Borges · The Garden of Forking Paths", d: "3 days ago" },
          ].map((r) => (
            <li key={r.t} className="flex items-center justify-between px-4 py-3.5">
              <span className="text-[14px]">{r.t}</span>
              <span className="font-mono-data text-[11px] text-on-surface-variant">
                {r.d}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
