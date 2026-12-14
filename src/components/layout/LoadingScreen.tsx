export function LoadingScreen({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] px-6 text-center"
    >
      <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />
        <span className="absolute inset-2 animate-pulse rounded-full border border-purple-400/30 bg-purple-500/10" />
        <span className="font-display text-lg font-bold text-cyan-300">MM</span>
      </div>
      <p className="font-display text-lg font-semibold text-slate-100">
        Initializing Digital Universe
      </p>
      <p className="mt-1 font-mono text-xs text-slate-400">
        Loading 3D scene &amp; textures...
      </p>
    </div>
  );
}
