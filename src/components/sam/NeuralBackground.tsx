/**
 * Ambient "neural clouds" — slow-drifting blob gradients behind every screen.
 * Pure CSS/SVG (no canvas) so it stays performant on mobile.
 */
export function NeuralBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* deep base */}
      <div className="absolute inset-0 bg-[#05070a]" />

      {/* drifting auroras */}
      <div
        className="anim-neural absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full opacity-60 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,242,255,0.35), transparent 70%)",
        }}
      />
      <div
        className="anim-neural absolute -right-40 top-1/3 h-[600px] w-[600px] rounded-full opacity-50 blur-[120px]"
        style={{
          animationDelay: "-6s",
          background:
            "radial-gradient(circle, rgba(138,43,226,0.4), transparent 70%)",
        }}
      />
      <div
        className="anim-neural absolute -bottom-40 left-1/4 h-[500px] w-[500px] rounded-full opacity-40 blur-[110px]"
        style={{
          animationDelay: "-12s",
          background:
            "radial-gradient(circle, rgba(0,105,111,0.6), transparent 70%)",
        }}
      />

      {/* subtle grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.04] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="n">
          <feTurbulence baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
    </div>
  );
}
