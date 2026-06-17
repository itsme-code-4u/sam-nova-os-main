/**
 * SAM AI Energy Core — Flagship Voice Assistant Centerpiece
 * Production-ready • 10-layer architecture • Full state system
 * GPU-accelerated • 60fps • Spring physics
 */
import {
  motion,
  useAnimation,
  AnimatePresence,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { Mic } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════════════ */

type OrbState = "idle" | "listening" | "thinking" | "speaking";

interface OrbProps {
  state?: OrbState;
  size?: number;
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONSTANTS  — tuned for premium aesthetics
═══════════════════════════════════════════════════════════════════════════ */

const C = {
  cyan:       "rgba(0,242,255,",
  cyanSolid:  "#00f2ff",
  teal:       "rgba(0,180,200,",
  blue:       "rgba(0,140,255,",
  white:      "rgba(255,255,255,",
  silver:     "rgba(200,220,230,",
} as const;

function rgba(base: string, a: number) {
  return base + a + ")";
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 1 — AMBIENT GLOW
   Outermost atmospheric envelope. Breathes gently in idle.
═══════════════════════════════════════════════════════════════════════════ */

function AmbientGlow({ size, state }: { size: number; state: OrbState }) {
  const config = {
    idle:      { scale: [1, 1.06, 1], opacity: [0.18, 0.30, 0.18], dur: 5.5 },
    listening: { scale: [1, 1.18, 1], opacity: [0.35, 0.60, 0.35], dur: 1.8 },
    thinking:  { scale: [1, 1.12, 1], opacity: [0.28, 0.50, 0.28], dur: 1.2 },
    speaking:  { scale: [1, 1.20, 1], opacity: [0.40, 0.70, 0.40], dur: 0.85 },
  }[state];

  const outerSize = size * 1.5;
  const midSize   = size * 1.25;
  const innerSize = size * 1.0;

  return (
    <div className="absolute" style={{ width: outerSize, height: outerSize, top: "50%", left: "50%",
      marginTop: -outerSize / 2, marginLeft: -outerSize / 2, pointerEvents: "none" }}>
      {/* Far ambient */}
      <motion.div className="absolute inset-0 rounded-full"
        animate={{ scale: config.scale, opacity: config.opacity }}
        transition={{ duration: config.dur, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: `radial-gradient(circle, ${rgba(C.cyan, 0.12)} 0%, ${rgba(C.teal, 0.06)} 35%, transparent 65%)` }} />
      {/* Mid ambient */}
      <motion.div className="absolute rounded-full"
        style={{ width: midSize, height: midSize, top: "50%", left: "50%",
          marginTop: -midSize / 2, marginLeft: -midSize / 2,
          background: `radial-gradient(circle, ${rgba(C.cyan, 0.20)} 0%, ${rgba(C.blue, 0.08)} 40%, transparent 68%)` }}
        animate={{ scale: config.scale.map(s => s * 0.97) as number[], opacity: config.opacity.map(o => o * 1.4) as number[] }}
        transition={{ duration: config.dur * 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} />
      {/* Inner ambient */}
      <motion.div className="absolute rounded-full"
        style={{ width: innerSize, height: innerSize, top: "50%", left: "50%",
          marginTop: -innerSize / 2, marginLeft: -innerSize / 2,
          background: `radial-gradient(circle, ${rgba(C.cyan, 0.30)} 0%, ${rgba(C.cyan, 0.10)} 35%, transparent 60%)`,
          filter: "blur(8px)" }}
        animate={{ scale: config.scale.map(s => s * 0.95) as number[], opacity: config.opacity.map(o => o * 1.8) as number[] }}
        transition={{ duration: config.dur * 0.85, repeat: Infinity, ease: "easeInOut", delay: 0.1 }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 2 — OUTER ENERGY RING
   Largest ring. Continuous arc, slow rotation, intelligence aesthetic.
═══════════════════════════════════════════════════════════════════════════ */

function OuterEnergyRing({ size, state }: { size: number; state: OrbState }) {
  const ringSize = size * 0.99;
  const r = ringSize / 2 - 2;
  const circ = 2 * Math.PI * r;

  const speed = { idle: 45, listening: 18, thinking: 6, speaking: 10 }[state];
  const glowStr = { idle: 0.6, listening: 0.9, thinking: 0.85, speaking: 1.0 }[state];
  const scaleAnim = {
    idle:      { scale: 1 },
    listening: { scale: [1, 1.04, 1] },
    thinking:  { scale: 1 },
    speaking:  { scale: [1, 1.03, 1.01, 1.03, 1] },
  }[state];
  const scaleTrans = {
    idle:      {},
    listening: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
    thinking:  {},
    speaking:  { duration: 0.7, repeat: Infinity, ease: "easeInOut" as const },
  }[state];

  return (
    <motion.div className="absolute" style={{ width: ringSize, height: ringSize }}
      animate={scaleAnim} transition={scaleTrans}>
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}>
        <defs>
          <linearGradient id="oe-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor={C.cyanSolid} stopOpacity={glowStr} />
            <stop offset="25%"  stopColor="#00b8d4"     stopOpacity={glowStr * 0.6} />
            <stop offset="60%"  stopColor={C.cyanSolid} stopOpacity={glowStr * 0.1} />
            <stop offset="100%" stopColor={C.cyanSolid} stopOpacity="0" />
          </linearGradient>
          <filter id="oe-glow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        {/* Main arc */}
        <circle cx={ringSize/2} cy={ringSize/2} r={r}
          fill="none" stroke="url(#oe-grad)" strokeWidth="1.8"
          strokeDasharray={`${circ * 0.55} ${circ * 0.45}`}
          strokeLinecap="round" filter="url(#oe-glow)" />
        {/* Counter thin rail */}
        <circle cx={ringSize/2} cy={ringSize/2} r={r - 3}
          fill="none" stroke={rgba(C.cyan, 0.15)} strokeWidth="0.5"
          strokeDasharray={`${circ * 0.08} ${circ * 0.04}`}
          strokeLinecap="round" />
      </motion.svg>
      {/* Counter-rotating accent */}
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: speed * 1.6, repeat: Infinity, ease: "linear" }}>
        <circle cx={ringSize/2} cy={ringSize/2} r={r}
          fill="none" stroke={rgba(C.cyan, 0.22)} strokeWidth="0.7"
          strokeDasharray={`${circ * 0.12} ${circ * 0.08}`}
          strokeLinecap="round" />
      </motion.svg>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 3 — NEURAL ACTIVITY RING
   Mid-outer ring. Segmented. Accelerates during thinking.
═══════════════════════════════════════════════════════════════════════════ */

function NeuralActivityRing({ size, state }: { size: number; state: OrbState }) {
  const ringSize = size * 0.865;
  const r = ringSize / 2 - 1.5;
  const circ = 2 * Math.PI * r;
  const segments = 32;
  const dashLen = circ / segments * 0.6;
  const gapLen  = circ / segments * 0.4;

  const speedCW  = { idle: 35, listening: 14, thinking: 4,  speaking: 8  }[state];
  const speedCCW = { idle: 50, listening: 20, thinking: 6,  speaking: 12 }[state];
  const opacity  = { idle: 0.5, listening: 0.8, thinking: 0.95, speaking: 0.85 }[state];

  return (
    <div className="absolute" style={{ width: ringSize, height: ringSize }}>
      {/* CW segmented ring */}
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: speedCW, repeat: Infinity, ease: "linear" }}>
        <defs>
          <filter id="na-glow">
            <feGaussianBlur stdDeviation="1.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <circle cx={ringSize/2} cy={ringSize/2} r={r}
          fill="none" stroke={rgba(C.cyan, opacity)} strokeWidth="1.2"
          strokeDasharray={`${dashLen} ${gapLen}`} strokeLinecap="round"
          filter="url(#na-glow)" />
      </motion.svg>
      {/* CCW dashed counter ring */}
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: speedCCW, repeat: Infinity, ease: "linear" }}>
        <circle cx={ringSize/2} cy={ringSize/2} r={r - 4}
          fill="none" stroke={rgba(C.silver, opacity * 0.35)} strokeWidth="0.6"
          strokeDasharray={`${dashLen * 0.4} ${gapLen * 1.6}`} strokeLinecap="round" />
      </motion.svg>
      {/* Thinking state: pulsing bright segment */}
      {state === "thinking" && (
        <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
          style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}>
          <motion.circle cx={ringSize/2} cy={ringSize/2} r={r}
            fill="none" stroke={rgba(C.cyan, 1)} strokeWidth="2"
            strokeDasharray={`${circ * 0.08} ${circ * 0.92}`}
            strokeLinecap="round"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }} />
        </motion.svg>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 4 — DATA PROCESSING RING
   Precision tick-mark ring with data transfer effect during thinking.
═══════════════════════════════════════════════════════════════════════════ */

function DataProcessingRing({ size, state }: { size: number; state: OrbState }) {
  const ringSize = size * 0.76;
  const r = ringSize / 2 - 1;
  const circ = 2 * Math.PI * r;

  const rotSpeed = { idle: 60, listening: 24, thinking: 3.5, speaking: 14 }[state];
  const tickOpacity = { idle: 0.22, listening: 0.40, thinking: 0.75, speaking: 0.38 }[state];

  const TICKS = 64;
  const ticks = Array.from({ length: TICKS }, (_, i) => {
    const a = (i / TICKS) * Math.PI * 2;
    const isMajor = i % 8 === 0;
    const isMid   = i % 4 === 0;
    const outerR  = ringSize / 2 - 1;
    const innerR  = isMajor ? outerR - 7 : isMid ? outerR - 5 : outerR - 3.5;
    return { a, outerR, innerR, isMajor, isMid };
  });

  return (
    <div className="absolute" style={{ width: ringSize, height: ringSize }}>
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: rotSpeed, repeat: Infinity, ease: "linear" }}>
        <defs>
          <filter id="dp-glow">
            <feGaussianBlur stdDeviation="1" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="dp-arc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={C.cyanSolid} stopOpacity="0.9" />
            <stop offset="100%" stopColor={C.cyanSolid} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* Outer precision rail */}
        <circle cx={ringSize/2} cy={ringSize/2} r={r}
          fill="none" stroke={rgba(C.cyan, 0.18)} strokeWidth="0.4" />
        {/* Tick marks */}
        {ticks.map(({ a, outerR, innerR, isMajor, isMid }, i) => {
          const cx = ringSize/2;
          const cy = ringSize/2;
          const x1 = cx + Math.cos(a) * outerR;
          const y1 = cy + Math.sin(a) * outerR;
          const x2 = cx + Math.cos(a) * innerR;
          const y2 = cy + Math.sin(a) * innerR;
          const col = isMajor
            ? rgba(C.cyan, tickOpacity * 2.2)
            : isMid
            ? rgba(C.cyan, tickOpacity * 1.2)
            : rgba(C.silver, tickOpacity * 0.8);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={col} strokeWidth={isMajor ? 0.8 : isMid ? 0.5 : 0.3}
              filter={isMajor ? "url(#dp-glow)" : undefined} />
          );
        })}
        {/* Arc accent */}
        <circle cx={ringSize/2} cy={ringSize/2} r={r - 9}
          fill="none" stroke={rgba(C.cyan, 0.30)} strokeWidth="0.6"
          strokeDasharray={`${circ * 0.25} ${circ * 0.15} ${circ * 0.05} ${circ * 0.55}`}
          strokeLinecap="round" />
      </motion.svg>
      {/* Thinking: data transfer sweep */}
      {state === "thinking" && (
        <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
          style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}>
          <motion.circle cx={ringSize/2} cy={ringSize/2} r={r - 5}
            fill="none" stroke={rgba(C.cyan, 0.9)} strokeWidth="1.5"
            strokeDasharray={`${circ * 0.04} ${circ * 0.96}`}
            strokeLinecap="round"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }} />
        </motion.svg>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 5 — INNER INTELLIGENCE RING
   Closest ring to nucleus. Thicker, more prominent. Reacts strongly.
═══════════════════════════════════════════════════════════════════════════ */

function InnerIntelligenceRing({ size, state }: { size: number; state: OrbState }) {
  const ringSize = size * 0.63;
  const r = ringSize / 2 - 2;
  const circ = 2 * Math.PI * r;

  const speedA = { idle: 22, listening: 9,  thinking: 2.8, speaking: 5 }[state];
  const speedB = { idle: 30, listening: 13, thinking: 4.0, speaking: 7 }[state];
  const glow   = { idle: 0.7, listening: 0.95, thinking: 1.0, speaking: 0.95 }[state];

  const scaleConfig = {
    idle:      { scale: 1 },
    listening: { scale: [1, 1.04, 1] },
    thinking:  { scale: [1, 0.98, 1.02, 1] },
    speaking:  { scale: [1, 1.05, 1, 1.05, 1] },
  }[state];

  return (
    <motion.div className="absolute" style={{ width: ringSize, height: ringSize }}
      animate={scaleConfig}
      transition={{ duration: state === "speaking" ? 0.6 : 1.8, repeat: Infinity, ease: "easeInOut" }}>
      {/* Primary arc CW */}
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: speedA, repeat: Infinity, ease: "linear" }}>
        <defs>
          <linearGradient id="ii-g1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor={C.cyanSolid} stopOpacity={glow} />
            <stop offset="40%"  stopColor="#4de8ff"     stopOpacity={glow * 0.65} />
            <stop offset="75%"  stopColor={C.cyanSolid} stopOpacity={glow * 0.12} />
            <stop offset="100%" stopColor={C.cyanSolid} stopOpacity="0" />
          </linearGradient>
          <filter id="ii-glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <circle cx={ringSize/2} cy={ringSize/2} r={r}
          fill="none" stroke="url(#ii-g1)" strokeWidth="2.2"
          strokeDasharray={`${circ * 0.65} ${circ * 0.35}`}
          strokeLinecap="round" filter="url(#ii-glow)" />
      </motion.svg>
      {/* Counter arc CCW */}
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: speedB, repeat: Infinity, ease: "linear" }}>
        <defs>
          <linearGradient id="ii-g2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#c8f8ff" stopOpacity={glow * 0.8} />
            <stop offset="50%"  stopColor={C.cyanSolid} stopOpacity={glow * 0.3} />
            <stop offset="100%" stopColor={C.cyanSolid} stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx={ringSize/2} cy={ringSize/2} r={r - 4}
          fill="none" stroke="url(#ii-g2)" strokeWidth="1.0"
          strokeDasharray={`${circ * 0.35} ${circ * 0.65}`}
          strokeLinecap="round" />
      </motion.svg>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 6 — PARTICLE ECOSYSTEM
   18 intelligently orbiting particles across 3 orbital shells.
═══════════════════════════════════════════════════════════════════════════ */

interface ParticleDef {
  orbitR: number;
  size: number;
  speed: number;
  delay: number;
  startAngle: number;
  bright: boolean;
  type: "micro" | "node" | "fragment";
}

function buildParticleEcosystem(): ParticleDef[] {
  const particles: ParticleDef[] = [];
  const shells = [
    { count: 4, rFrac: 0.52, baseSpeed: 9,  type: "node"     as const },
    { count: 7, rFrac: 0.62, baseSpeed: 14, type: "micro"    as const },
    { count: 7, rFrac: 0.74, baseSpeed: 22, type: "fragment" as const },
  ];
  shells.forEach(({ count, rFrac, baseSpeed, type }) => {
    for (let i = 0; i < count; i++) {
      const offset = (i / count) * Math.PI * 2;
      particles.push({
        orbitR:     rFrac,
        size:       type === "node" ? 3.5 : type === "micro" ? 2 : 1.5,
        speed:      baseSpeed + (i % 3) * 2.5,
        delay:      (i * 0.4) % (baseSpeed + (i % 3) * 2.5),
        startAngle: offset,
        bright:     i % 3 === 0,
        type,
      });
    }
  });
  return particles;
}

const PARTICLES = buildParticleEcosystem();

function OrbitalParticle({
  def, parentSize, active, state,
}: {
  def: ParticleDef;
  parentSize: number;
  active: boolean;
  state: OrbState;
}) {
  const r = (parentSize / 2) * def.orbitR;
  const opacityBase = active
    ? (def.bright ? 0.95 : 0.70)
    : (def.bright ? 0.55 : 0.30);
  const speedMult = state === "thinking" ? 0.6 : state === "listening" ? 0.75 : 1;
  const scalePulse = active ? [0.9, 1.4, 0.9] : [0.8, 1.0, 0.8];

  const glowColor = def.type === "node"
    ? `0 0 ${def.size * 4}px ${rgba(C.cyan, 0.9)}, 0 0 ${def.size * 8}px ${rgba(C.cyan, 0.4)}`
    : `0 0 ${def.size * 3}px ${rgba(C.cyan, 0.7)}`;

  return (
    <motion.div className="absolute"
      style={{ top: "50%", left: "50%", marginTop: -def.size / 2, marginLeft: -def.size / 2 }}
      animate={{ rotate: 360 }}
      transition={{ duration: def.speed * speedMult, repeat: Infinity, ease: "linear", delay: def.delay }}>
      <motion.div
        style={{
          position: "absolute",
          width: def.size,
          height: def.size,
          borderRadius: "50%",
          background: def.type === "node"
            ? `radial-gradient(circle, #fff 0%, ${C.cyanSolid} 50%, transparent 100%)`
            : `radial-gradient(circle, rgba(255,255,255,0.9) 0%, ${C.cyanSolid} 70%, transparent 100%)`,
          boxShadow: glowColor,
          transform: `translateX(${r * Math.cos(def.startAngle)}px) translateY(${r * Math.sin(def.startAngle)}px)`,
        }}
        animate={{ opacity: [opacityBase * 0.5, opacityBase, opacityBase * 0.5], scale: scalePulse }}
        transition={{ duration: def.speed * 0.55, repeat: Infinity, ease: "easeInOut", delay: def.delay * 0.5 }}
      />
    </motion.div>
  );
}

function ParticleEcosystem({ size, state }: { size: number; state: OrbState }) {
  const active = state === "listening" || state === "speaking";
  return (
    <div className="absolute" style={{ width: size, height: size, top: 0, left: 0 }}>
      {PARTICLES.map((def, i) => (
        <OrbitalParticle key={i} def={def} parentSize={size} active={active} state={state} />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 7 — VOICE REACTIVE LAYER
   Wave pulse emissions for listening + speaking.
═══════════════════════════════════════════════════════════════════════════ */

function VoicePulse({ size, color, delay = 0, active }: {
  size: number; color: string; delay?: number; active: boolean;
}) {
  const controls = useAnimation();
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (!active) { controls.stop(); controls.set({ opacity: 0, scale: 1 }); return; }
    const run = async () => {
      while (mounted.current && active) {
        await controls.start({
          scale: [1, 1.55],
          opacity: [0.5, 0],
          transition: { duration: 2.2, ease: [0.16, 1, 0.3, 1], delay },
        });
      }
    };
    run();
  }, [active, controls, delay]);

  return (
    <motion.div animate={controls}
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, border: `1.5px solid ${color}`,
        boxShadow: `0 0 8px ${color}, inset 0 0 4px ${color}`, opacity: 0 }} />
  );
}

function VoiceReactiveLayer({ size, state }: { size: number; state: OrbState }) {
  const isListening = state === "listening";
  const isSpeaking  = state === "speaking";

  return (
    <>
      {/* Listening pulses */}
      <VoicePulse size={size * 0.70} color={rgba(C.cyan, 0.65)} delay={0}   active={isListening} />
      <VoicePulse size={size * 0.70} color={rgba(C.cyan, 0.45)} delay={0.7} active={isListening} />
      <VoicePulse size={size * 0.70} color={rgba(C.cyan, 0.25)} delay={1.4} active={isListening} />
      {/* Speaking pulses — wider, harmonic */}
      <VoicePulse size={size * 0.82} color={rgba(C.cyan, 0.55)} delay={0}    active={isSpeaking} />
      <VoicePulse size={size * 0.82} color={rgba(C.cyan, 0.38)} delay={0.55} active={isSpeaking} />
      <VoicePulse size={size * 0.90} color={rgba(C.teal, 0.30)} delay={0.28} active={isSpeaking} />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 8 — THINKING STATE LAYER
   Internal energy circulation. Neural computation visualization.
═══════════════════════════════════════════════════════════════════════════ */

function ThinkingStateLayer({ size, active }: { size: number; active: boolean }) {
  if (!active) return null;

  const arcs = [
    { r: size * 0.195, speed: 1.1, color: rgba(C.cyan, 0.95), w: 2.0, cw: true,  arc: 0.18 },
    { r: size * 0.165, speed: 1.7, color: rgba(C.cyan, 0.70), w: 1.2, cw: false, arc: 0.28 },
    { r: size * 0.135, speed: 1.3, color: rgba(C.cyan, 0.85), w: 1.5, cw: true,  arc: 0.14 },
    { r: size * 0.115, speed: 2.1, color: rgba(C.white, 0.45), w: 0.8, cw: false, arc: 0.32 },
  ];

  return (
    <>
      {arcs.map((arc, i) => {
        const d = arc.r * 2;
        const circ = 2 * Math.PI * (arc.r - arc.w);
        return (
          <motion.div key={i}
            className="absolute"
            style={{ width: d, height: d, top: "50%", left: "50%", marginTop: -arc.r, marginLeft: -arc.r }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: i * 0.1 }}>
            <motion.svg width={d} height={d} viewBox={`0 0 ${d} ${d}`}
              style={{ overflow: "visible" }}
              animate={{ rotate: arc.cw ? 360 : -360 }}
              transition={{ duration: arc.speed, repeat: Infinity, ease: "linear" }}>
              <motion.circle cx={arc.r} cy={arc.r} r={arc.r - arc.w}
                fill="none" stroke={arc.color} strokeWidth={arc.w}
                strokeDasharray={`${circ * arc.arc} ${circ * (1 - arc.arc)}`}
                strokeLinecap="round"
                animate={{ opacity: [0.4, 1.0, 0.4] }}
                transition={{ duration: arc.speed * 0.8, repeat: Infinity, ease: "easeInOut" }} />
            </motion.svg>
          </motion.div>
        );
      })}
      {/* Central data node flash */}
      <motion.div className="absolute rounded-full"
        style={{ width: size * 0.08, height: size * 0.08,
          background: `radial-gradient(circle, rgba(255,255,255,0.95), ${C.cyanSolid}, transparent)`,
          boxShadow: `0 0 12px ${rgba(C.cyan, 1)}, 0 0 24px ${rgba(C.cyan, 0.6)}` }}
        animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }} />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 9 — SPEAKING STATE LAYER
   Outward harmonic wave propagation.
═══════════════════════════════════════════════════════════════════════════ */

function SpeakingStateLayer({ size, active }: { size: number; active: boolean }) {
  const controls0 = useAnimation();
  const controls1 = useAnimation();
  const controls2 = useAnimation();
  const controlsList = [controls0, controls1, controls2];
  const mounted = useRef(false);

  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  useEffect(() => {
    if (!active) {
      controlsList.forEach(c => { c.stop(); c.set({ scale: 1, opacity: 0 }); });
      return;
    }
    const run = async (ctrl: ReturnType<typeof useAnimation>, delay: number, sizeFactor: number) => {
      await new Promise(r => setTimeout(r, delay * 1000));
      while (mounted.current && active) {
        await ctrl.start({
          scale: [1, 1 + 0.35 * sizeFactor],
          opacity: [0.55, 0],
          transition: { duration: 1.5, ease: [0.2, 0.8, 0.2, 1] },
        });
      }
    };
    run(controls0, 0, 1);
    run(controls1, 0.45, 1.1);
    run(controls2, 0.9, 1.2);
  }, [active]); // eslint-disable-line

  const sizes = [size * 0.62, size * 0.72, size * 0.81];
  const colors = [rgba(C.cyan, 0.55), rgba(C.teal, 0.40), rgba(C.blue, 0.25)];

  return (
    <>
      {controlsList.map((ctrl, i) => (
        <motion.div key={i} animate={ctrl}
          className="absolute rounded-full pointer-events-none"
          style={{ width: sizes[i], height: sizes[i], opacity: 0,
            border: `1.5px solid ${colors[i]}`,
            boxShadow: `0 0 12px ${colors[i]}` }} />
      ))}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LAYER 10 — NUCLEUS CORE (Code-driven, replaces PNG)
   Fully animated energy core with integrated mic icon.
   Reacts to listening, thinking, speaking, and idle states.
═══════════════════════════════════════════════════════════════════════════ */

function NucleusCore({ size, state }: { size: number; state: OrbState }) {
  const nucleusSize = size * 0.52;
  const innerR = nucleusSize / 2;

  const breathe = {
    idle:      { scale: [1, 1.025, 1] },
    listening: { scale: [1, 1.07, 1] },
    thinking:  { scale: [1, 1.015, 1.03, 1] },
    speaking:  { scale: [1, 1.06, 1.02, 1.06, 1] },
  }[state];

  const breatheTrans = {
    idle:      { duration: 5.0, repeat: Infinity, ease: "easeInOut" as const },
    listening: { duration: 1.3, repeat: Infinity, ease: "easeInOut" as const },
    thinking:  { duration: 0.85, repeat: Infinity, ease: "easeInOut" as const },
    speaking:  { duration: 0.62, repeat: Infinity, ease: "easeInOut" as const },
  }[state];

  const glowIntensity = {
    idle:      "0 0 20px rgba(0,220,255,0.3), 0 0 40px rgba(0,180,200,0.15), inset 0 0 20px rgba(0,242,255,0.1)",
    listening: "0 0 30px rgba(0,242,255,0.55), 0 0 60px rgba(0,200,240,0.3), inset 0 0 25px rgba(0,242,255,0.2)",
    thinking:  "0 0 26px rgba(0,200,255,0.5), 0 0 50px rgba(0,160,220,0.25), inset 0 0 22px rgba(0,242,255,0.15)",
    speaking:  "0 0 35px rgba(0,242,255,0.65), 0 0 70px rgba(0,220,255,0.35), inset 0 0 28px rgba(0,242,255,0.25)",
  }[state];

  /* Gradient colors shift per state */
  const gradientBg = {
    idle: `radial-gradient(circle at 35% 30%, rgba(0,242,255,0.12) 0%, rgba(0,80,100,0.08) 30%, rgba(5,7,10,0.95) 70%)`,
    listening: `radial-gradient(circle at 35% 30%, rgba(0,242,255,0.25) 0%, rgba(0,120,160,0.15) 30%, rgba(5,12,18,0.92) 70%)`,
    thinking: `radial-gradient(circle at 50% 50%, rgba(0,200,255,0.20) 0%, rgba(0,100,140,0.12) 30%, rgba(8,10,16,0.94) 70%)`,
    speaking: `radial-gradient(circle at 40% 35%, rgba(0,242,255,0.30) 0%, rgba(0,140,180,0.18) 30%, rgba(5,10,15,0.90) 70%)`,
  }[state];

  /* Internal energy arcs that orbit inside the nucleus */
  const nucleusArcs = [
    { r: innerR * 0.72, speed: 3.8, opacity: 0.6, arc: 0.3, w: 1.2, cw: true },
    { r: innerR * 0.55, speed: 5.2, opacity: 0.4, arc: 0.22, w: 0.8, cw: false },
    { r: innerR * 0.38, speed: 4.0, opacity: 0.5, arc: 0.18, w: 1.0, cw: true },
  ];

  const stateSpeedMult = {
    idle: 1, listening: 0.5, thinking: 0.3, speaking: 0.4,
  }[state];

  /* Mic icon animation config */
  const micScale = {
    idle:      { scale: [1, 1.02, 1] },
    listening: { scale: [1, 1.15, 1] },
    thinking:  { scale: [0.92, 1.0, 0.92] },
    speaking:  { scale: [1, 1.08, 1, 1.08, 1] },
  }[state];

  const micScaleTrans = {
    idle:      { duration: 4.0, repeat: Infinity, ease: "easeInOut" as const },
    listening: { duration: 0.8, repeat: Infinity, ease: "easeInOut" as const },
    thinking:  { duration: 1.2, repeat: Infinity, ease: "easeInOut" as const },
    speaking:  { duration: 0.5, repeat: Infinity, ease: "easeInOut" as const },
  }[state];

  const micColor = {
    idle: "rgba(0,242,255,0.6)",
    listening: "rgba(0,242,255,1)",
    thinking: "rgba(0,200,240,0.7)",
    speaking: "rgba(0,255,255,0.95)",
  }[state];

  const micGlow = {
    idle: "drop-shadow(0 0 3px rgba(0,242,255,0.3))",
    listening: "drop-shadow(0 0 8px rgba(0,242,255,0.8)) drop-shadow(0 0 16px rgba(0,242,255,0.4))",
    thinking: "drop-shadow(0 0 5px rgba(0,200,240,0.5))",
    speaking: "drop-shadow(0 0 10px rgba(0,255,255,0.7)) drop-shadow(0 0 20px rgba(0,242,255,0.35))",
  }[state];

  return (
    <motion.div className="relative rounded-full" style={{ willChange: "transform" }}
      animate={breathe} transition={breatheTrans}>
      <motion.div style={{
        width: nucleusSize,
        height: nucleusSize,
        borderRadius: "50%",
        overflow: "hidden",
        boxShadow: glowIntensity,
        background: gradientBg,
        transition: "box-shadow 0.8s ease, background 0.8s ease",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>

        {/* Deep core gradient base */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: `conic-gradient(from 0deg, rgba(0,242,255,0.05), rgba(0,100,140,0.08), rgba(138,43,226,0.04), rgba(0,242,255,0.05))`,
        }} />

        {/* Inner energy field */}
        <motion.div style={{
          position: "absolute", inset: "15%", borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0,242,255,0.08) 0%, transparent 70%)`,
        }}
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: state === "listening" ? 1.0 : 3.0, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Internal orbital arcs SVG */}
        <svg width={nucleusSize} height={nucleusSize}
          viewBox={`0 0 ${nucleusSize} ${nucleusSize}`}
          style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
          <defs>
            <filter id="nucleus-arc-glow">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {nucleusArcs.map((arc, i) => {
            const circ = 2 * Math.PI * arc.r;
            const stateOpacity = state === "idle" ? arc.opacity * 0.6 :
              state === "listening" ? arc.opacity * 1.5 :
              state === "thinking" ? arc.opacity * 1.8 :
              arc.opacity * 1.6;
            return (
              <motion.circle key={i}
                cx={nucleusSize / 2} cy={nucleusSize / 2} r={arc.r}
                fill="none"
                stroke={rgba(C.cyan, Math.min(stateOpacity, 1))}
                strokeWidth={arc.w}
                strokeDasharray={`${circ * arc.arc} ${circ * (1 - arc.arc)}`}
                strokeLinecap="round"
                filter="url(#nucleus-arc-glow)"
                style={{ transformOrigin: `${nucleusSize / 2}px ${nucleusSize / 2}px` }}
                animate={{ rotate: arc.cw ? [0, 360] : [360, 0] }}
                transition={{ duration: arc.speed * stateSpeedMult, repeat: Infinity, ease: "linear" }}
              />
            );
          })}
        </svg>

        {/* Hexagonal lattice pattern (subtle) */}
        <svg width={nucleusSize} height={nucleusSize}
          viewBox={`0 0 ${nucleusSize} ${nucleusSize}`}
          style={{ position: "absolute", top: 0, left: 0, opacity: state === "idle" ? 0.08 : 0.15, transition: "opacity 0.6s ease" }}>
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const hexR = innerR * 0.35;
            const cx = nucleusSize / 2 + Math.cos(angle) * hexR;
            const cy = nucleusSize / 2 + Math.sin(angle) * hexR;
            return (
              <line key={i}
                x1={nucleusSize / 2} y1={nucleusSize / 2}
                x2={cx} y2={cy}
                stroke={rgba(C.cyan, 0.3)}
                strokeWidth="0.4"
              />
            );
          })}
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const nextAngle = ((i + 1) / 6) * Math.PI * 2;
            const hexR = innerR * 0.35;
            return (
              <line key={`h-${i}`}
                x1={nucleusSize / 2 + Math.cos(angle) * hexR}
                y1={nucleusSize / 2 + Math.sin(angle) * hexR}
                x2={nucleusSize / 2 + Math.cos(nextAngle) * hexR}
                y2={nucleusSize / 2 + Math.sin(nextAngle) * hexR}
                stroke={rgba(C.cyan, 0.25)}
                strokeWidth="0.3"
              />
            );
          })}
        </svg>

        {/* Central mic icon — the soul of the nucleus */}
        <motion.div
          animate={micScale}
          transition={micScaleTrans}
          style={{
            position: "relative",
            zIndex: 5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            filter: micGlow,
            transition: "filter 0.5s ease",
          }}
        >
          <Mic
            size={nucleusSize * 0.28}
            color={micColor}
            strokeWidth={1.5}
            style={{ transition: "color 0.5s ease" }}
          />
        </motion.div>

        {/* Listening state: audio wave rings inside nucleus */}
        <AnimatePresence>
          {state === "listening" && (
            <>
              {[0, 1, 2].map(i => (
                <motion.div key={`listen-ring-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: nucleusSize * (0.5 + i * 0.12),
                    height: nucleusSize * (0.5 + i * 0.12),
                    border: `1px solid ${rgba(C.cyan, 0.4 - i * 0.1)}`,
                  }}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.3, 0.6, 0.3] }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{
                    duration: 1.2 + i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Thinking state: scanning line */}
        <AnimatePresence>
          {state === "thinking" && (
            <motion.div
              style={{
                position: "absolute",
                width: "80%",
                height: "1.5px",
                background: `linear-gradient(90deg, transparent 0%, ${rgba(C.cyan, 0.8)} 50%, transparent 100%)`,
                borderRadius: 2,
                boxShadow: `0 0 8px ${rgba(C.cyan, 0.5)}`,
              }}
              initial={{ opacity: 0, top: "20%" }}
              animate={{ opacity: [0, 1, 1, 0], top: ["20%", "40%", "60%", "80%"] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>

        {/* Speaking state: outward radial bursts */}
        <AnimatePresence>
          {state === "speaking" && (
            <>
              {[0, 1, 2, 3].map(i => {
                const angle = (i / 4) * Math.PI * 2;
                return (
                  <motion.div key={`speak-burst-${i}`}
                    style={{
                      position: "absolute",
                      width: 3,
                      height: 3,
                      borderRadius: "50%",
                      background: rgba(C.cyan, 0.9),
                      boxShadow: `0 0 6px ${rgba(C.cyan, 0.7)}`,
                    }}
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0.8, 0],
                      x: [0, Math.cos(angle) * innerR * 0.55],
                      y: [0, Math.sin(angle) * innerR * 0.55],
                      scale: [1, 0.3],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: i * 0.2,
                    }}
                  />
                );
              })}
            </>
          )}
        </AnimatePresence>

        {/* Holographic specular highlight */}
        <motion.div className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.12) 0%, transparent 50%)`,
          }}
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Outer nucleus rim glow */}
        <div className="absolute inset-0 rounded-full pointer-events-none" style={{
          border: `1px solid ${rgba(C.cyan, state === "idle" ? 0.15 : 0.35)}`,
          transition: "border-color 0.6s ease",
        }} />
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PRECISION BORDER DETAIL
   Fine engraved ring just outside nucleus. Engineering aesthetic.
═══════════════════════════════════════════════════════════════════════════ */

function PrecisionBorder({ size, state }: { size: number; state: OrbState }) {
  const ringSize = size * 0.565;
  const r = ringSize / 2 - 1;
  const circ = 2 * Math.PI * r;
  const speed = { idle: 80, listening: 30, thinking: 8, speaking: 18 }[state];

  return (
    <div className="absolute" style={{ width: ringSize, height: ringSize }}>
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}>
        <circle cx={ringSize/2} cy={ringSize/2} r={r}
          fill="none" stroke={rgba(C.cyan, 0.20)} strokeWidth="0.4"
          strokeDasharray={`${circ * 0.04} ${circ * 0.008}`} />
      </motion.svg>
      <motion.svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: speed * 1.4, repeat: Infinity, ease: "linear" }}>
        <circle cx={ringSize/2} cy={ringSize/2} r={r - 3}
          fill="none" stroke={rgba(C.silver, 0.12)} strokeWidth="0.3"
          strokeDasharray={`${circ * 0.02} ${circ * 0.015}`} />
      </motion.svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LISTENING ARC INDICATOR
   Audio-reactive half-arc that activates during listening.
═══════════════════════════════════════════════════════════════════════════ */

function ListeningArcIndicator({ size, active }: { size: number; active: boolean }) {
  const ringSize = size * 0.725;
  const r = ringSize / 2 - 2;
  const circ = 2 * Math.PI * r;

  return (
    <AnimatePresence>
      {active && (
        <motion.svg
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}
          style={{ overflow: "visible", position: "absolute" }}>
          <defs>
            <filter id="la-glow">
              <feGaussianBlur stdDeviation="2.5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {[0, 1, 2].map(i => (
            <motion.circle key={i}
              cx={ringSize/2} cy={ringSize/2} r={r}
              fill="none" stroke={rgba(C.cyan, 0.8)} strokeWidth="2"
              strokeDasharray={`${circ * 0.18} ${circ * 0.82}`}
              strokeLinecap="round" filter="url(#la-glow)"
              style={{ transformOrigin: `${ringSize/2}px ${ringSize/2}px` }}
              animate={{ rotate: [i * 120, i * 120 + 360], opacity: [0.5, 1, 0.5] }}
              transition={{ rotate: { duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.25 },
                opacity: { duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 } }} />
          ))}
        </motion.svg>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ORB — MAIN EXPORT
   Composes all 10 layers into the production flagship centerpiece.
═══════════════════════════════════════════════════════════════════════════ */

export function Orb({ state = "listening", size = 260 }: OrbProps) {
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size, willChange: "transform" }}>

      {/* ── LAYER 1: Ambient atmospheric glow ── */}
      <AmbientGlow size={size} state={state} />

      {/* ── LAYER 2: Outer energy ring ── */}
      <OuterEnergyRing size={size} state={state} />

      {/* ── LAYER 3: Neural activity ring ── */}
      <NeuralActivityRing size={size} state={state} />

      {/* ── LAYER 4: Data processing ring ── */}
      <DataProcessingRing size={size} state={state} />

      {/* ── LAYER 5: Inner intelligence ring ── */}
      <InnerIntelligenceRing size={size} state={state} />

      {/* ── LAYER 6: Particle ecosystem ── */}
      <ParticleEcosystem size={size} state={state} />

      {/* ── LAYER 7: Voice reactive pulses ── */}
      <VoiceReactiveLayer size={size} state={state} />

      {/* ── Listening arc indicator ── */}
      <ListeningArcIndicator size={size} active={state === "listening"} />

      {/* ── Precision engineering border ── */}
      <PrecisionBorder size={size} state={state} />

      {/* ── LAYER 8: Thinking internal circulation ── */}
      <ThinkingStateLayer size={size} active={state === "thinking"} />

      {/* ── LAYER 9: Speaking harmonic waves ── */}
      <SpeakingStateLayer size={size} active={state === "speaking"} />

      {/* ── LAYER 10: Nucleus core (code-driven with mic) ── */}
      <NucleusCore size={size} state={state} />

    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   WAVEFORM — unchanged export
═══════════════════════════════════════════════════════════════════════════ */

/** Reactive waveform under the orb */
export function Waveform({ bars = 36 }: { bars?: number }) {
  return (
    <div className="flex h-12 items-center justify-center gap-[3px]">
      {Array.from({ length: bars }).map((_, i) => {
        const seed = (i * 13) % 7;
        return (
          <motion.span
            key={i}
            animate={{ scaleY: [0.25, 0.4 + ((i * 7) % 9) / 12, 0.7, 0.3, 0.55, 0.2] }}
            transition={{ duration: 1.6 + seed * 0.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.02 }}
            className="block w-[3px] origin-center rounded-full"
            style={{
              height: 40,
              background: "linear-gradient(180deg, rgba(0,242,255,0.95), rgba(138,43,226,0.6))",
              boxShadow: "0 0 8px rgba(0,242,255,0.4)",
            }}
          />
        );
      })}
    </div>
  );
}
