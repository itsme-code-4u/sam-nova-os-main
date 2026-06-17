/**
 * useVoice — thin hook over the Web Speech API.
 * - SpeechRecognition for live transcripts
 * - speechSynthesis for replies
 * Falls back gracefully (supported=false) on browsers without it.
 */
import { useCallback, useEffect, useRef, useState } from "react";

type AssistantState = "idle" | "listening" | "thinking" | "speaking";

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string; confidence: number };
  }>;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
}

export function useVoice() {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<AssistantState>("idle");
  const [transcript, setTranscript] = useState("");
  const [finalText, setFinalText] = useState("");
  const [reply, setReply] = useState("");
  const [error, setError] = useState<string | null>(null);

  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const Ctor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike })
        .SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;
    if (!Ctor) return;
    setSupported(true);
    const rec = new Ctor();
    rec.lang = navigator.language || "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e) => {
      let interim = "";
      let finalChunk = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalChunk += r[0].transcript;
        else interim += r[0].transcript;
      }
      setTranscript((finalChunk + " " + interim).trim());
      if (finalChunk) setFinalText(finalChunk.trim());
    };
    rec.onerror = (e) => {
      setError(e.error);
      setState("idle");
    };
    rec.onend = () => {
      setState((s) => (s === "listening" ? "thinking" : s));
    };
    recRef.current = rec;
    return () => {
      try { rec.abort(); } catch { /* noop */ }
    };
  }, []);

  const start = useCallback(() => {
    if (!recRef.current) return;
    setTranscript("");
    setFinalText("");
    setReply("");
    setError(null);
    setState("listening");
    try { recRef.current.start(); } catch { /* already started */ }
  }, []);

  const stop = useCallback(() => {
    if (!recRef.current) return;
    try { recRef.current.stop(); } catch { /* noop */ }
  }, []);

  const speak = useCallback((text: string) => {
    setReply(text);
    setState("speaking");
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setTimeout(() => setState("idle"), 1500);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.02;
    u.pitch = 1;
    u.onend = () => setState("idle");
    u.onerror = () => setState("idle");
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }, []);

  return {
    supported,
    state,
    transcript,
    finalText,
    reply,
    error,
    start,
    stop,
    speak,
    setState,
  };
}

/** Tiny rule-based intent resolver — gives the demo real, deterministic answers. */
export function resolveIntent(input: string): string {
  const q = input.toLowerCase().trim();
  if (!q) return "I didn't catch that. Try again whenever you're ready.";

  if (/\b(time|clock|hour)\b/.test(q)) {
    return `It's ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;
  }
  if (/\b(date|day|today)\b/.test(q)) {
    return `Today is ${new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}.`;
  }
  if (/\b(weather|temperature|cold|hot)\b/.test(q)) {
    return "I can't reach a weather feed yet — link a provider in Settings and I'll handle it.";
  }
  if (/\b(remind|reminder|remember)\b/.test(q)) {
    return "Saved. I'll surface it when the moment matters.";
  }
  if (/\b(timer|set a timer)\b/.test(q)) {
    const m = q.match(/(\d+)\s*(min|minute|sec|second|hour)/);
    return m ? `Timer set for ${m[1]} ${m[2]}.` : "How long should the timer run?";
  }
  if (/^(hi|hey|hello|yo|sup)\b/.test(q)) {
    return "Hey. I'm here — what do you need?";
  }
  if (/\b(thank|thanks)\b/.test(q)) return "Anytime.";
  if (/\b(your name|who are you)\b/.test(q)) {
    return "I'm SAM — your voice companion.";
  }
  if (/\b(joke|funny)\b/.test(q)) {
    return "Why did the neural net cross the road? To minimize the loss on the other side.";
  }
  return `Heard: "${input}". I'd route this through my reasoning model, but no provider is connected yet.`;
}
