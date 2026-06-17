import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Sparkles } from "lucide-react";
import { Shell } from "@/components/sam/Shell";
import { Orb, Waveform } from "@/components/sam/Orb";
import { useVoice, resolveIntent } from "@/components/sam/useVoice";

/* ─────────────────────────────────────────────────────────────────────────────
   Route
───────────────────────────────────────────────────────────────────────────── */

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAM — Voice Intelligence" },
      {
        name: "description",
        content: "Speak naturally. SAM listens, understands context, and acts before you ask.",
      },
      { property: "og:title", content: "SAM — Voice Intelligence" },
      {
        property: "og:description",
        content: "A 2050 voice assistant. Glass, holographic, intelligent.",
      },
    ],
  }),
  component: VoiceHome,
});

/* ─────────────────────────────────────────────────────────────────────────────
   MicRings — SVG rings orbiting the mic button
───────────────────────────────────────────────────────────────────────────── */

function MicRings({ listening }: { listening: boolean }) {
  const outerSize = 118;
  const innerSize = 92;
  const or = outerSize / 2 - 1.5;
  const ir = innerSize / 2 - 1.5;
  const outerCirc = 2 * Math.PI * or;
  const innerCirc = 2 * Math.PI * ir;

  const outerSpeed = listening ? 4 : 20;
  const innerSpeed = listening ? 6 : 28;
  const glowColor  = listening ? "rgba(255,90,90,0.85)" : "rgba(0,242,255,0.85)";
  const dimColor   = listening ? "rgba(255,90,90,0.25)" : "rgba(0,220,255,0.20)";

  return (
    <div
      className="pointer-events-none absolute"
      style={{ width: outerSize, height: outerSize, top: "50%", left: "50%",
        marginTop: -outerSize / 2, marginLeft: -outerSize / 2 }}
    >
      {/* Outer rotating arc */}
      <motion.svg
        width={outerSize} height={outerSize}
        viewBox={`0 0 ${outerSize} ${outerSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: outerSpeed, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="mic-outer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor={glowColor} stopOpacity="1" />
            <stop offset="50%"  stopColor={glowColor} stopOpacity="0.4" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </linearGradient>
          <filter id="mic-outer-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Main arc — 60% coverage */}
        <circle
          cx={outerSize / 2} cy={outerSize / 2} r={or}
          fill="none"
          stroke="url(#mic-outer-grad)"
          strokeWidth="1.8"
          strokeDasharray={`${outerCirc * 0.6} ${outerCirc * 0.4}`}
          strokeLinecap="round"
          filter="url(#mic-outer-glow)"
        />
        {/* Counter thin rail */}
        <circle
          cx={outerSize / 2} cy={outerSize / 2} r={or - 4}
          fill="none"
          stroke={dimColor}
          strokeWidth="0.5"
          strokeDasharray={`${outerCirc * 0.06} ${outerCirc * 0.04}`}
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Inner counter-rotating arc */}
      <motion.svg
        width={innerSize} height={innerSize}
        viewBox={`0 0 ${innerSize} ${innerSize}`}
        style={{
          overflow: "visible", position: "absolute",
          top: (outerSize - innerSize) / 2, left: (outerSize - innerSize) / 2,
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: innerSpeed, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <filter id="mic-inner-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <circle
          cx={innerSize / 2} cy={innerSize / 2} r={ir}
          fill="none"
          stroke={listening ? "rgba(255,120,120,0.65)" : "rgba(100,240,255,0.55)"}
          strokeWidth="1.2"
          strokeDasharray={`${innerCirc * 0.35} ${innerCirc * 0.15} ${innerCirc * 0.05} ${innerCirc * 0.45}`}
          strokeLinecap="round"
          filter="url(#mic-inner-glow)"
        />
      </motion.svg>

      {/* Tick marks rail (static) */}
      <svg
        width={outerSize} height={outerSize}
        viewBox={`0 0 ${outerSize} ${outerSize}`}
        style={{ overflow: "visible", position: "absolute", top: 0, left: 0 }}
      >
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i / 36) * Math.PI * 2;
          const isMajor = i % 9 === 0;
          const rOuter = or + 4;
          const rInner = isMajor ? rOuter - 5 : rOuter - 3;
          const cx = outerSize / 2;
          const cy = outerSize / 2;
          return (
            <line key={i}
              x1={cx + Math.cos(angle) * rOuter} y1={cy + Math.sin(angle) * rOuter}
              x2={cx + Math.cos(angle) * rInner} y2={cy + Math.sin(angle) * rInner}
              stroke={listening ? "rgba(255,120,120,0.30)" : "rgba(0,220,255,0.20)"}
              strokeWidth={isMajor ? 0.8 : 0.4}
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ClickRipple — burst animation on tap
───────────────────────────────────────────────────────────────────────────── */

function ClickRipple({ trigger, listening }: { trigger: number; listening: boolean }) {
  const ctrl = useAnimation();
  const color = listening ? "rgba(255,90,90,0.7)" : "rgba(0,242,255,0.7)";

  useEffect(() => {
    if (!trigger) return;
    ctrl.start({
      scale: [1, 1.9],
      opacity: [0.7, 0],
      transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] },
    });
  }, [trigger, ctrl, color]);

  return (
    <motion.div
      animate={ctrl}
      className="pointer-events-none absolute rounded-full"
      style={{
        width: 70, height: 70,
        border: `2px solid ${color}`,
        boxShadow: `0 0 16px ${color}`,
        opacity: 0,
      }}
    />
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ListeningPulse — ambient waves while mic is active
───────────────────────────────────────────────────────────────────────────── */

function ListeningPulse({ active }: { active: boolean }) {
  const ctrls = [useAnimation(), useAnimation(), useAnimation()];
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  useEffect(() => {
    if (!active) { ctrls.forEach(c => { c.stop(); c.set({ scale: 1, opacity: 0 }); }); return; }
    const run = async (c: ReturnType<typeof useAnimation>, delay: number) => {
      await new Promise(r => setTimeout(r, delay * 1000));
      while (mounted.current && active) {
        await c.start({ scale: [1, 1.8], opacity: [0.45, 0],
          transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] } });
      }
    };
    run(ctrls[0], 0); run(ctrls[1], 0.5); run(ctrls[2], 1.0);
  }, [active]); // eslint-disable-line

  const sizes = [72, 72, 72];
  return (
    <>
      {ctrls.map((c, i) => (
        <motion.div key={i} animate={c}
          className="pointer-events-none absolute rounded-full"
          style={{ width: sizes[i], height: sizes[i], opacity: 0,
            border: "1.5px solid rgba(0,242,255,0.6)",
            boxShadow: "0 0 8px rgba(0,242,255,0.4)" }} />
      ))}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MicDock — premium futuristic mic section (sticky bottom inside shell)
───────────────────────────────────────────────────────────────────────────── */

function MicDock({
  state,
  onToggle,
  supported,
}: {
  state: "idle" | "listening" | "thinking" | "speaking";
  onToggle: () => void;
  supported: boolean;
}) {
  const isListening = state === "listening";
  const [rippleTrigger, setRippleTrigger] = useState(0);

  const handleClick = () => {
    setRippleTrigger(t => t + 1);
    onToggle();
  };

  const statusLabel = {
    idle:      "Tap to speak",
    listening: "Listening · tap to stop",
    thinking:  "Processing…",
    speaking:  "SAM is responding…",
  }[state];

  const btnGlow = isListening
    ? "0 0 22px rgba(255,80,80,0.55), 0 0 48px rgba(200,0,0,0.22), inset 0 0 14px rgba(255,100,100,0.12)"
    : "0 0 22px rgba(0,242,255,0.45), 0 0 48px rgba(0,180,200,0.18), inset 0 0 14px rgba(0,242,255,0.10)";

  const btnBg = isListening
    ? "radial-gradient(circle at 40% 35%, rgba(255,80,80,0.22) 0%, rgba(140,0,0,0.14) 60%, rgba(0,0,0,0.35) 100%)"
    : "radial-gradient(circle at 40% 35%, rgba(0,242,255,0.18) 0%, rgba(0,120,160,0.12) 60%, rgba(0,0,0,0.35) 100%)";

  const btnBorder = isListening ? "rgba(255,90,90,0.75)" : "rgba(0,242,255,0.72)";

  return (
    <div
      className="shrink-0"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 1.25rem))",
        paddingTop: "0.35rem",
        background: "linear-gradient(to top, rgba(5,7,10,0.92) 60%, transparent)",
      }}
    >
      {/* Subtle top divider line */}
      <div
        style={{
          width: "60%",
          height: 1,
          marginBottom: "0.85rem",
          background: isListening
            ? "linear-gradient(90deg, transparent, rgba(255,90,90,0.25), transparent)"
            : "linear-gradient(90deg, transparent, rgba(0,242,255,0.18), transparent)",
          transition: "background 0.5s ease",
        }}
      />

      {/* Status label */}
      <motion.p
        key={statusLabel}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.3 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: isListening ? "rgba(255,140,140,0.85)" : "rgba(180,230,235,0.65)",
          marginBottom: "0.7rem",
          transition: "color 0.4s ease",
          position: "relative",
        }}
      >
        {statusLabel}
      </motion.p>

      {/* Mic button + rings container */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 120,
          height: 120,
        }}
      >
        {/* Rotating rings */}
        <MicRings listening={isListening} />

        {/* Listening pulse waves */}
        <ListeningPulse active={isListening} />

        {/* Click ripple */}
        <ClickRipple trigger={rippleTrigger} listening={isListening} />

        {/* Central mic button */}
        <motion.button
          onClick={handleClick}
          disabled={!supported}
          aria-label={isListening ? "Stop listening" : "Start listening"}
          whileTap={{ scale: 0.84 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          style={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            background: btnBg,
            border: `1.5px solid ${btnBorder}`,
            boxShadow: btnGlow,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: supported ? "pointer" : "default",
            outline: "none",
            position: "relative",
            zIndex: 2,
            transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
            opacity: supported ? 1 : 0.45,
          }}
        >
          {/* Specular highlight */}
          <div style={{
            position: "absolute", top: "12%", left: "18%",
            width: "28%", height: "20%",
            background: "radial-gradient(circle, rgba(255,255,255,0.55), transparent 70%)",
            borderRadius: "50%",
            filter: "blur(2px)",
            pointerEvents: "none",
          }} />

          {/* Icon with scale pulse when listening */}
          <motion.div
            animate={isListening ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.9, repeat: isListening ? Infinity : 0, ease: "easeInOut" }}
          >
            {isListening ? (
              <MicOff
                size={26}
                color="rgba(255,130,130,0.95)"
                strokeWidth={1.8}
              />
            ) : (
              <Mic
                size={26}
                color="rgba(0,242,255,0.95)"
                strokeWidth={1.8}
              />
            )}
          </motion.div>
        </motion.button>

        {/* Thinking indicator — small orbiting dot */}
        {state === "thinking" && (
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 6, height: 6,
              background: "rgba(0,242,255,0.9)",
              boxShadow: "0 0 8px rgba(0,242,255,0.8)",
              top: "50%", left: "50%",
              marginTop: -3, marginLeft: -3,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <div style={{
              position: "absolute",
              width: 6, height: 6,
              transform: `translateX(44px) translateY(0px)`,
              borderRadius: "50%",
              background: "rgba(0,242,255,0.9)",
            }} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   VoiceHome — main page
───────────────────────────────────────────────────────────────────────────── */

function VoiceHome() {
  const [greeting, setGreeting] = useState<string>("Welcome back");
  const [orbSize, setOrbSize] = useState(240);

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(
      h < 5 ? "Still up" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening",
    );
  }, []);

  /* Responsive orb sizing */
  useEffect(() => {
    const calcSize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Scale based on smaller dimension, capped for large screens
      const base = Math.min(vw, vh);
      if (base < 360) setOrbSize(180);
      else if (base < 400) setOrbSize(200);
      else if (base < 500) setOrbSize(230);
      else if (base < 700) setOrbSize(260);
      else setOrbSize(280);
    };
    calcSize();
    window.addEventListener("resize", calcSize);
    return () => window.removeEventListener("resize", calcSize);
  }, []);

  const voice = useVoice();
  const { state, transcript, finalText, reply, supported, start, stop, speak } = voice;

  useEffect(() => {
    if (!finalText) return;
    const answer = resolveIntent(finalText);
    const t = setTimeout(() => speak(answer), 450);
    return () => clearTimeout(t);
  }, [finalText, speak]);

  const handleToggle = () => (state === "listening" ? stop() : start());

  const statusLine =
    state === "listening"
      ? "Listening…"
      : state === "thinking"
        ? "Thinking…"
        : state === "speaking"
          ? "Responding…"
          : supported
            ? "Tap the mic to speak"
            : "Voice input unsupported";

  return (
    <Shell status={state === "idle" ? "Idle · ready" : statusLine} hidNav>
      {/* ── Greeting ──────────────────────────────────── */}
      <motion.section
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-2 flex-shrink-0"
      >
        <p className="label-caps">Session · Divyanshu</p>
        <h1 className="mt-1.5 font-display text-[clamp(22px,6vw,30px)] font-semibold leading-[1.1] tracking-tight">
          {greeting},
          <br />
          <span className="bg-gradient-to-r from-cyan-soft via-cyan to-violet bg-clip-text text-transparent">
            SAM is {state === "listening" ? "listening" : "ready"}.
          </span>
        </h1>
        <motion.p
          key={statusLine}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-1 text-sm text-on-surface-variant"
        >
          {statusLine}
        </motion.p>
      </motion.section>

      {/* ── Orb — pure visual centerpiece ─────────────── */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-2 grid flex-shrink-0 place-items-center"
        style={{ overflow: "visible" }}
      >
        <Orb size={orbSize} state={state} />
      </motion.div>

      {/* ── Conversation card ─────── */}
      <AnimatePresence mode="wait">
        {(transcript || reply) && (
          <motion.div
            key={reply || transcript}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card mb-4 px-5 py-4"
          >
            {transcript && (
              <>
                <div className="flex items-center justify-between">
                  <p className="label-caps !text-cyan">You said</p>
                  {state === "listening" && (
                    <span className="font-mono-data text-[11px] text-on-surface-variant">
                      live · 48 kHz
                    </span>
                  )}
                </div>
                <p className="mt-2 font-display text-lg leading-snug">"{transcript}"</p>
                {state === "listening" && (
                  <div className="mt-3">
                    <Waveform />
                  </div>
                )}
              </>
            )}
            {reply && (
              <div className={transcript ? "mt-4 border-t border-white/5 pt-3" : ""}>
                <div className="flex items-center gap-2">
                  <span
                    className="grid h-5 w-5 place-items-center rounded-full"
                    style={{ background: "var(--grad-orb)" }}
                  >
                    <Sparkles className="h-2.5 w-2.5 text-[#05070a]" />
                  </span>
                  <p className="label-caps !text-violet">SAM</p>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-on-surface">{reply}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mic Dock — sticks to bottom of phone column ── */}
      <MicDock
        state={state}
        onToggle={handleToggle}
        supported={supported}
      />
    </Shell>
  );
}
